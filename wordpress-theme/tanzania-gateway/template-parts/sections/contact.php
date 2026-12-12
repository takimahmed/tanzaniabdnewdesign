<?php
/**
 * Contact details, map and the enquiry form.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$phone = tg_mod( 'phone' );
$email = tg_mod( 'email' );
$addr  = tg_mod( 'address' );
$map   = tg_mod( 'map_query' );
$sent  = isset( $_GET['enquiry'] ) ? sanitize_key( wp_unslash( $_GET['enquiry'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
?>
<section class="section contact-sec<?php echo esc_attr( tg_first_class( $args ) ); ?>" id="contact">
	<div class="wrap">
		<div class="contact-card reveal">
			<div class="contact-info">
				<?php if ( tg_mod( 'contact_tag' ) ) : ?><span class="tag tag-light"><?php echo esc_html( tg_mod( 'contact_tag' ) ); ?></span><?php endif; ?>
				<h2<?php tg_i18n_attr( 'contact_title', 'contact-title' ); ?>><?php tg_e( 'contact_title' ); ?></h2>
				<?php if ( tg_mod( 'contact_text' ) ) : ?><p><?php tg_e( 'contact_text' ); ?></p><?php endif; ?>
				<ul>
					<?php if ( $addr ) : ?><li><span class="ci"><?php echo tg_icon( 'pin' ); // phpcs:ignore ?></span><span><?php echo nl2br( esc_html( $addr ) ); ?></span></li><?php endif; ?>
					<?php if ( $phone ) : ?><li><span class="ci"><?php echo tg_icon( 'phone' ); // phpcs:ignore ?></span><a href="<?php echo esc_url( tg_tel(), array( 'tel' ) ); ?>"><?php echo esc_html( $phone ); ?></a></li><?php endif; ?>
					<?php if ( $email ) : ?><li><span class="ci"><?php echo tg_icon( 'mail' ); // phpcs:ignore ?></span><a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?></a></li><?php endif; ?>
				</ul>
				<?php if ( tg_socials() ) : ?>
				<div class="c-social">
					<span>Follow us</span>
					<?php tg_social_icons(); ?>
				</div>
				<?php endif; ?>
				<?php if ( $map ) : ?>
				<iframe class="map" title="<?php echo esc_attr( 'Map: ' . $map ); ?>" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
					src="<?php echo esc_url( 'https://maps.google.com/maps?q=' . rawurlencode( $map ) . '&z=16&output=embed' ); ?>"></iframe>
				<?php endif; ?>
			</div>

			<?php if ( trim( (string) tg_mod( 'form_shortcode' ) ) ) : ?>
			<div class="form form-plugin">
				<?php if ( tg_mod( 'form_title' ) ) : ?><h3><?php echo esc_html( tg_mod( 'form_title' ) ); ?></h3><?php endif; ?>
				<?php if ( tg_mod( 'form_text' ) ) : ?><p><?php echo esc_html( tg_mod( 'form_text' ) ); ?></p><?php endif; ?>
				<?php echo do_shortcode( tg_mod( 'form_shortcode' ) ); // phpcs:ignore ?>
			</div>
			<?php else : ?>
			<form class="form" id="enquiry" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" data-wp novalidate>
				<h3><?php echo esc_html( tg_mod( 'form_title' ) ); ?></h3>
				<?php if ( tg_mod( 'form_text' ) ) : ?><p><?php echo esc_html( tg_mod( 'form_text' ) ); ?></p><?php endif; ?>
				<input type="hidden" name="action" value="tg_enquiry">
				<?php wp_nonce_field( 'tg_enquiry', 'tg_nonce' ); ?>
				<div class="hp-field" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="tg_hp" tabindex="-1" autocomplete="off"></div>
				<div class="field-row">
					<div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
					<div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
				</div>
				<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
				<div class="field">
					<label for="f-topic">What do you need help with?</label>
					<select id="f-topic" name="topic">
						<?php foreach ( tg_lines( tg_mod( 'form_topics' ) ) as $t ) : ?>
						<option value="<?php echo esc_attr( $t ); ?>"><?php echo esc_html( 'Quote request' === $t ? 'Request a quote' : $t ); ?></option>
						<?php endforeach; ?>
					</select>
				</div>
				<div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" placeholder="Where would you like to go, when, and how can we help?" required></textarea></div>
				<button class="pill pill-brand pill-arrow" type="submit">
					Send enquiry
					<span class="arrow"><?php echo tg_icon( 'arrow', '2' ); // phpcs:ignore ?></span>
				</button>
				<p class="form-note<?php echo 'sent' === $sent ? ' is-ok' : ( $sent ? ' is-error' : '' ); ?>" aria-live="polite"><?php
				if ( 'sent' === $sent ) {
					echo esc_html( tg_mod( 'form_success' ) );
				} elseif ( 'invalid' === $sent ) {
					echo 'Please add your name, a valid email address and a short message.';
				} elseif ( $sent ) {
					echo 'Sorry, the message could not be sent. Please call or email us directly.';
				}
				?></p>
			</form>
			<?php endif; ?>
		</div>
	</div>
</section>
