<?php
/**
 * Enquiry form and newsletter sign-up.
 * Enquiries are saved in Tanzania Site → Enquiries and emailed to the address in the Customizer.
 * Newsletter addresses are saved and listed in Appearance → Tanzania Setup (with CSV download).
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

add_action( 'admin_post_nopriv_tg_enquiry', 'tg_handle_enquiry' );
add_action( 'admin_post_tg_enquiry', 'tg_handle_enquiry' );
function tg_handle_enquiry() {
	$back = wp_get_referer();
	$back = $back ? $back : home_url( '/' );
	$back = remove_query_arg( array( 'enquiry', 'topic', 'subscribed' ), $back );
	$go   = function ( $status ) use ( $back ) {
		wp_safe_redirect( add_query_arg( 'enquiry', $status, $back ) . '#contact' );
		exit;
	};

	// Logged-in users must send a valid token. Visitors are not checked, because cached pages
	// would hold an expired token; the hidden trap field and the rate limit below stop bots.
	if ( is_user_logged_in() && ( ! isset( $_POST['tg_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['tg_nonce'] ), 'tg_enquiry' ) ) ) {
		$go( 'expired' );
	}
	$p = array_map(
		function ( $v ) {
			return is_string( $v ) ? $v : '';
		},
		wp_unslash( $_POST )
	);
	if ( ! empty( $p['tg_hp'] ) ) { // Trap field: people never see it, bots fill it.
		$go( 'sent' );
	}
	$name  = sanitize_text_field( $p['name'] ?? '' );
	$email = sanitize_email( $p['email'] ?? '' );
	$phone = sanitize_text_field( $p['phone'] ?? '' );
	$topic = sanitize_text_field( $p['topic'] ?? '' );
	$msg   = sanitize_textarea_field( $p['message'] ?? '' );
	if ( '' === $name || ! is_email( $email ) || '' === $msg ) {
		$go( 'invalid' );
	}

	// Simple flood limit: 5 enquiries per 10 minutes per visitor.
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'tg_enq_' . md5( $ip );
	$n   = (int) get_transient( $key );
	if ( $n >= 5 ) {
		$go( 'busy' );
	}
	set_transient( $key, $n + 1, 10 * MINUTE_IN_SECONDS );

	$id = wp_insert_post(
		array(
			'post_type'    => 'tg_enquiry',
			'post_status'  => 'private',
			'post_title'   => $name . ' — ' . $topic,
			'post_content' => $msg,
		)
	);
	if ( $id && ! is_wp_error( $id ) ) {
		update_post_meta( $id, '_tg_name', $name );
		update_post_meta( $id, '_tg_email', $email );
		update_post_meta( $id, '_tg_phone', $phone );
		update_post_meta( $id, '_tg_topic', $topic );
	}

	$to = tg_mod( 'email' );
	$to = is_email( $to ) ? $to : get_option( 'admin_email' );
	$body = "Name: $name\nEmail: $email\nPhone: $phone\nTopic: $topic\n\n$msg\n\n— " . home_url( '/' );
	$mailed = wp_mail( $to, 'Enquiry: ' . $topic . ' (' . $name . ')', $body, array( 'Reply-To: ' . $name . ' <' . $email . '>' ) );

	// Saved in the dashboard even if the email could not be sent, so it still counts as received.
	$go( ( $id && ! is_wp_error( $id ) ) || $mailed ? 'sent' : 'failed' );
}

add_action( 'admin_post_nopriv_tg_subscribe', 'tg_handle_subscribe' );
add_action( 'admin_post_tg_subscribe', 'tg_handle_subscribe' );
add_action( 'wp_ajax_nopriv_tg_subscribe', 'tg_handle_subscribe' );
add_action( 'wp_ajax_tg_subscribe', 'tg_handle_subscribe' );
function tg_handle_subscribe() {
	$ajax  = wp_doing_ajax();
	$raw   = isset( $_POST['email'] ) && is_string( $_POST['email'] ) ? wp_unslash( $_POST['email'] ) : '';
	$email = sanitize_email( $raw );
	$token = is_user_logged_in() ? ( isset( $_POST['tg_nonce'] ) && is_string( $_POST['tg_nonce'] ) && wp_verify_nonce( sanitize_key( $_POST['tg_nonce'] ), 'tg_subscribe' ) ) : true;
	$ip    = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key   = 'tg_sub_' . md5( $ip );
	$count = (int) get_transient( $key );
	$ok    = $token && is_email( $email ) && empty( $_POST['tg_hp'] ) && $count < 5;
	set_transient( $key, $count + 1, 10 * MINUTE_IN_SECONDS );
	if ( $ok ) {
		$list = get_option( 'tg_subscribers', array() );
		$list = is_array( $list ) ? $list : array();
		if ( ! isset( $list[ strtolower( $email ) ] ) ) {
			$list[ strtolower( $email ) ] = current_time( 'mysql' );
			update_option( 'tg_subscribers', $list, false );
			$to = tg_mod( 'email' );
			wp_mail( is_email( $to ) ? $to : get_option( 'admin_email' ), 'New newsletter subscriber', $email . ' subscribed on ' . home_url( '/' ) );
		}
	}
	if ( $ajax ) {
		$ok ? wp_send_json_success() : wp_send_json_error();
	}
	$back = wp_get_referer();
	$back = remove_query_arg( array( 'enquiry', 'topic', 'subscribed' ), $back ? $back : home_url( '/' ) );
	wp_safe_redirect( add_query_arg( 'subscribed', $ok ? '1' : '0', $back ) . '#subscribe' );
	exit;
}
