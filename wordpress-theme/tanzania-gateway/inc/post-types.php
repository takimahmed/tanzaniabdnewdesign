<?php
/**
 * Content types: everything that repeats on the site is a list you can add to, edit, reorder ("Order" field) or delete.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', 'tg_register_types' );
function tg_register_types() {
	$types = array(
		'tg_service'   => array( 'Services', 'Service', 'dashicons-portfolio', array( 'title', 'editor', 'thumbnail', 'page-attributes' ), true ),
		'tg_album'     => array( 'Photo Albums', 'Photo Album', 'dashicons-format-gallery', array( 'title', 'page-attributes' ), false ),
		'tg_video'     => array( 'Videos', 'Video', 'dashicons-video-alt3', array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes' ), false ),
		'tg_slide'     => array( 'City Slides', 'City Slide', 'dashicons-images-alt2', array( 'title', 'thumbnail', 'page-attributes' ), false ),
		'tg_partner'   => array( 'Experience Strip', 'Organisation', 'dashicons-groups', array( 'title', 'page-attributes' ), false ),
		'tg_milestone' => array( 'Timeline', 'Milestone', 'dashicons-flag', array( 'title', 'editor', 'page-attributes' ), false ),
	);
	foreach ( $types as $type => $t ) {
		register_post_type(
			$type,
			array(
				'labels'          => array(
					'name'          => $t[0],
					'singular_name' => $t[1],
					'add_new'       => 'Add ' . $t[1],
					'add_new_item'  => 'Add ' . $t[1],
					'edit_item'     => 'Edit ' . $t[1],
					'all_items'     => 'All ' . $t[0],
					'menu_name'     => $t[0],
				),
				'public'          => $t[4],
				'show_ui'         => true,
				'show_in_menu'    => 'tg-content',
				'show_in_rest'    => true,
				'has_archive'     => false,
				'rewrite'         => $t[4] ? array( 'slug' => 'service' ) : false,
				'menu_icon'       => $t[2],
				'supports'        => $t[3],
				'capability_type' => 'post',
				'exclude_from_search' => ! $t[4],
				'publicly_queryable'  => $t[4],
			)
		);
	}

	// Enquiries from the contact form (private: only visible in the dashboard).
	register_post_type(
		'tg_enquiry',
		array(
			'labels'       => array(
				'name'          => 'Enquiries',
				'singular_name' => 'Enquiry',
				'menu_name'     => 'Enquiries',
				'edit_item'     => 'Enquiry',
			),
			'public'       => false,
			'show_ui'      => true,
			'show_in_menu' => 'tg-content',
			'supports'     => array( 'title', 'editor' ),
			'capabilities' => array( 'create_posts' => 'do_not_allow' ),
			'map_meta_cap' => true,
		)
	);
}

/** One "Tanzania Site" menu holds all the lists. */
add_action( 'admin_menu', 'tg_admin_menu', 9 );
function tg_admin_menu() {
	add_menu_page( 'Tanzania Site', 'Tanzania Site', 'edit_posts', 'tg-content', 'tg_content_overview', 'dashicons-admin-site-alt3', 21 );
}

function tg_content_overview() {
	$links = array(
		'tg_service'   => 'Service cards, consultancy cards and the top strip under the menu.',
		'tg_album'     => 'Photo albums shown as tabs in the gallery.',
		'tg_video'     => 'Video cards in "Stories from Africa".',
		'tg_slide'     => 'Photos in the "Why Africa?" slider.',
		'tg_partner'   => 'Names in the "Experience with" strip.',
		'tg_milestone' => 'Steps in the biography timeline.',
		'tg_enquiry'   => 'Messages sent with the contact form.',
	);
	echo '<div class="wrap"><h1>Tanzania Site</h1><p>Every repeating part of the site is a list here. Use the <b>Order</b> box (Page Attributes) to change the order; lower numbers come first. Texts and pictures of the sections are in <a href="' . esc_url( admin_url( 'customize.php?autofocus[panel]=tg_panel' ) ) . '">Appearance → Customize → Tanzania Theme</a>.</p><table class="widefat striped" style="max-width:820px"><tbody>';
	foreach ( $links as $type => $desc ) {
		$o = get_post_type_object( $type );
		if ( ! $o ) {
			continue;
		}
		$n = wp_count_posts( $type );
		printf(
			'<tr><td style="width:200px"><a href="%s"><b>%s</b></a></td><td>%s</td><td style="width:60px">%d</td></tr>',
			esc_url( admin_url( 'edit.php?post_type=' . $type ) ),
			esc_html( $o->labels->name ),
			esc_html( $desc ),
			(int) ( isset( $n->publish ) ? $n->publish : 0 )
		);
	}
	echo '</tbody></table></div>';
}

/** Show the Order column and sort the admin lists by it. */
function tg_list_types() {
	return array( 'tg_service', 'tg_album', 'tg_video', 'tg_slide', 'tg_partner', 'tg_milestone' );
}
add_action(
	'pre_get_posts',
	function ( $q ) {
		if ( is_admin() && $q->is_main_query() && in_array( $q->get( 'post_type' ), tg_list_types(), true ) && ! $q->get( 'orderby' ) ) {
			$q->set( 'orderby', array( 'menu_order' => 'ASC', 'date' => 'ASC' ) );
		}
	}
);
foreach ( array( 'tg_service', 'tg_album', 'tg_video', 'tg_slide', 'tg_partner', 'tg_milestone' ) as $tg_t ) {
	add_filter(
		'manage_' . $tg_t . '_posts_columns',
		function ( $cols ) {
			$cols['tg_order'] = 'Order';
			return $cols;
		}
	);
	add_action(
		'manage_' . $tg_t . '_posts_custom_column',
		function ( $col, $id ) {
			if ( 'tg_order' === $col ) {
				echo (int) get_post_field( 'menu_order', $id );
			}
		},
		10,
		2
	);
}
unset( $tg_t );

/* --------------------------------------------------------------------------
 * Meta boxes
 * ----------------------------------------------------------------------- */

add_action( 'add_meta_boxes', 'tg_add_meta_boxes' );
function tg_add_meta_boxes() {
	add_meta_box( 'tg_service_box', 'Service settings', 'tg_service_box', 'tg_service', 'side' );
	add_meta_box( 'tg_album_box', 'Photos', 'tg_album_box', 'tg_album', 'normal', 'high' );
	add_meta_box( 'tg_video_box', 'Video settings', 'tg_video_box', 'tg_video', 'normal', 'high' );
	add_meta_box( 'tg_slide_box', 'Slide', 'tg_slide_box', 'tg_slide', 'normal' );
	add_meta_box( 'tg_page_box', 'Page header', 'tg_page_box', 'page', 'side' );
	add_meta_box( 'tg_enquiry_box', 'Sender', 'tg_enquiry_box', 'tg_enquiry', 'side' );
}

/** Block editor is not needed for the small types; the classic screen shows the boxes better. */
add_filter(
	'use_block_editor_for_post_type',
	function ( $use, $type ) {
		return in_array( $type, array( 'tg_album', 'tg_slide', 'tg_partner', 'tg_milestone', 'tg_enquiry', 'tg_video', 'tg_service' ), true ) ? false : $use;
	},
	10,
	2
);

function tg_service_box( $post ) {
	wp_nonce_field( 'tg_meta', 'tg_meta_nonce' );
	$icon  = get_post_meta( $post->ID, '_tg_icon', true );
	$group = get_post_meta( $post->ID, '_tg_group', true );
	$strip = get_post_meta( $post->ID, '_tg_strip', true );
	$link  = get_post_meta( $post->ID, '_tg_link', true );
	echo '<p><label><b>Icon</b><br><select name="tg_icon" style="width:100%">';
	foreach ( tg_icon_choices() as $k => $label ) {
		printf( '<option value="%s"%s>%s</option>', esc_attr( $k ), selected( $icon, $k, false ), esc_html( $label ) );
	}
	echo '</select></label></p>';
	echo '<p><small>A picture (Featured image) replaces the icon if you set one.</small></p>';
	echo '<p><label><b>Show in</b><br><select name="tg_group" style="width:100%">';
	foreach ( array( 'main' => 'Our Services (big cards)', 'consultancy' => 'Consultancy (small cards)' ) as $k => $label ) {
		printf( '<option value="%s"%s>%s</option>', esc_attr( $k ), selected( $group ? $group : 'main', $k, false ), esc_html( $label ) );
	}
	echo '</select></label></p>';
	printf( '<p><label><b>Label in the top strip</b><br><input type="text" name="tg_strip" value="%s" style="width:100%%"></label><br><small>Leave empty to keep it out of the strip under the menu.</small></p>', esc_attr( $strip ) );
	printf( '<p><label><b>Link (optional)</b><br><input type="text" name="tg_link" value="%s" style="width:100%%" placeholder="services"></label><br><small>Page slug (e.g. contact) or full URL. Empty: the card has no link and the strip goes to the Services page.</small></p>', esc_attr( $link ) );
}

function tg_album_box( $post ) {
	wp_nonce_field( 'tg_meta', 'tg_meta_nonce' );
	$ids  = get_post_meta( $post->ID, '_tg_photos', true );
	$desc = get_post_meta( $post->ID, '_tg_desc', true );
	printf( '<p><label><b>Short description</b> (shown above the photos)<br><textarea name="tg_desc" rows="2" style="width:100%%">%s</textarea></label></p>', esc_textarea( $desc ) );
	echo '<p><b>Photos</b> — add, remove and drag to reorder.</p>';
	printf( '<input type="hidden" name="tg_photos" class="tg-photos-input" value="%s">', esc_attr( $ids ) );
	echo '<ul class="tg-photos">';
	foreach ( array_filter( array_map( 'absint', explode( ',', (string) $ids ) ) ) as $id ) {
		$src = wp_get_attachment_image_url( $id, 'thumbnail' );
		if ( $src ) {
			printf( '<li data-id="%d"><img src="%s" alt=""><button type="button" class="tg-remove" aria-label="Remove">×</button></li>', (int) $id, esc_url( $src ) );
		}
	}
	echo '</ul><p><button type="button" class="button button-primary tg-add-photos">Add photos</button></p>';
}

function tg_video_box( $post ) {
	wp_nonce_field( 'tg_meta', 'tg_meta_nonce' );
	$yt    = get_post_meta( $post->ID, '_tg_yt', true );
	$hl    = get_post_meta( $post->ID, '_tg_highlight', true );
	$btn   = get_post_meta( $post->ID, '_tg_button', true );
	printf( '<p><label><b>YouTube link or ID</b><br><input type="text" name="tg_yt" value="%s" style="width:100%%" placeholder="https://www.youtube.com/watch?v=…"></label></p>', esc_attr( $yt ) );
	printf( '<p><label><input type="checkbox" name="tg_highlight" value="1"%s> Highlighted card (green)</label></p>', checked( $hl, '1', false ) );
	printf( '<p><label><b>Button text</b><br><input type="text" name="tg_button" value="%s" placeholder="Watch video"></label></p>', esc_attr( $btn ) );
	echo '<p><small><b>Excerpt</b> = short text on the card. <b>Main text</b> = text shown under the video in the pop-up. The thumbnail comes from YouTube unless you set a Featured image.</small></p>';
}

function tg_slide_box( $post ) {
	echo '<p>Set the photo with <b>Featured image</b> (right column). The title is used as the photo description for screen readers.</p>';
}

function tg_page_box( $post ) {
	wp_nonce_field( 'tg_meta', 'tg_meta_nonce' );
	$lead    = get_post_meta( $post->ID, '_tg_lead', true );
	$hide    = get_post_meta( $post->ID, '_tg_hide_hero', true );
	$overlap = get_post_meta( $post->ID, '_tg_overlap', true );
	printf( '<p><label><b>Line under the title</b><br><textarea name="tg_lead" rows="3" style="width:100%%">%s</textarea></label></p>', esc_textarea( $lead ) );
	printf( '<p><label><input type="checkbox" name="tg_hide_hero" value="1"%s> Hide the green page header</label></p>', checked( $hide, '1', false ) );
	printf( '<p><label><input type="checkbox" name="tg_overlap" value="1"%s> First section overlaps the header (contact style)</label></p>', checked( $overlap, '1', false ) );
}

function tg_enquiry_box( $post ) {
	foreach ( array( '_tg_name' => 'Name', '_tg_email' => 'Email', '_tg_phone' => 'Phone', '_tg_topic' => 'Topic' ) as $k => $label ) {
		$v = get_post_meta( $post->ID, $k, true );
		if ( '_tg_email' === $k && $v ) {
			$v = '<a href="mailto:' . esc_attr( $v ) . '">' . esc_html( $v ) . '</a>';
		} elseif ( '_tg_phone' === $k && $v ) {
			$v = '<a href="tel:' . esc_attr( preg_replace( '/[^0-9+]/', '', $v ) ) . '">' . esc_html( $v ) . '</a>';
		} else {
			$v = esc_html( $v );
		}
		echo '<p><b>' . esc_html( $label ) . ':</b> ' . $v . '</p>'; // phpcs:ignore
	}
}

add_action( 'save_post', 'tg_save_meta', 10, 2 );
function tg_save_meta( $post_id, $post ) {
	if ( ! isset( $_POST['tg_meta_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['tg_meta_nonce'] ), 'tg_meta' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$p = wp_unslash( $_POST );
	switch ( $post->post_type ) {
		case 'tg_service':
			update_post_meta( $post_id, '_tg_icon', sanitize_key( $p['tg_icon'] ?? '' ) );
			update_post_meta( $post_id, '_tg_group', 'consultancy' === ( $p['tg_group'] ?? '' ) ? 'consultancy' : 'main' );
			update_post_meta( $post_id, '_tg_strip', sanitize_text_field( $p['tg_strip'] ?? '' ) );
			update_post_meta( $post_id, '_tg_link', sanitize_text_field( $p['tg_link'] ?? '' ) );
			break;
		case 'tg_album':
			$ids = implode( ',', array_filter( array_map( 'absint', explode( ',', (string) ( $p['tg_photos'] ?? '' ) ) ) ) );
			update_post_meta( $post_id, '_tg_photos', $ids );
			update_post_meta( $post_id, '_tg_desc', sanitize_textarea_field( $p['tg_desc'] ?? '' ) );
			break;
		case 'tg_video':
			update_post_meta( $post_id, '_tg_yt', sanitize_text_field( $p['tg_yt'] ?? '' ) );
			update_post_meta( $post_id, '_tg_highlight', empty( $p['tg_highlight'] ) ? '' : '1' );
			update_post_meta( $post_id, '_tg_button', sanitize_text_field( $p['tg_button'] ?? '' ) );
			break;
		case 'page':
			update_post_meta( $post_id, '_tg_lead', sanitize_textarea_field( $p['tg_lead'] ?? '' ) );
			update_post_meta( $post_id, '_tg_hide_hero', empty( $p['tg_hide_hero'] ) ? '' : '1' );
			update_post_meta( $post_id, '_tg_overlap', empty( $p['tg_overlap'] ) ? '' : '1' );
			break;
	}
}

/** Media picker for albums. */
add_action(
	'admin_enqueue_scripts',
	function ( $hook ) {
		$screen = get_current_screen();
		if ( $screen && 'tg_album' === $screen->post_type && in_array( $hook, array( 'post.php', 'post-new.php' ), true ) ) {
			wp_enqueue_media();
			wp_enqueue_script( 'jquery-ui-sortable' );
			wp_enqueue_script( 'tg-admin', get_template_directory_uri() . '/assets/js/admin.js', array( 'jquery', 'jquery-ui-sortable' ), TG_VERSION, true );
			wp_add_inline_style( 'wp-admin', '.tg-photos{display:flex;flex-wrap:wrap;gap:8px;margin:0}.tg-photos li{position:relative;width:96px;height:96px;margin:0;cursor:move}.tg-photos img{width:100%;height:100%;object-fit:cover;border-radius:4px}.tg-photos .tg-remove{position:absolute;top:2px;right:2px;width:22px;height:22px;border:0;border-radius:50%;background:#b32d2e;color:#fff;cursor:pointer;line-height:1}' );
		}
	}
);
