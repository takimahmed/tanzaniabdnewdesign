<?php
/**
 * Footer, floating help button, video pop-up and photo viewer.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$logo_id = get_theme_mod( 'custom_logo' );
$logo    = $logo_id ? wp_get_attachment_image_url( $logo_id, 'medium' ) : tg_asset( 'coat-of-arms.png' );
$phone   = tg_mod( 'phone' );
$email   = tg_mod( 'email' );
$addr    = tg_mod( 'address' );
$subbed  = isset( $_GET['subscribed'] ) ? sanitize_key( wp_unslash( $_GET['subscribed'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
?>
</main>

<footer class="site-footer">
	<div class="footer-panel">
		<div class="footer-top">
			<div class="f-brand">
				<div>
					<a class="brand brand-lg" href="<?php echo esc_url( home_url( '/' ) ); ?>">
						<img src="<?php echo esc_url( $logo ); ?>" alt="" width="80" height="80" loading="lazy">
						<span class="brand-text">
							<span class="brand-name"><?php echo esc_html( tg_mod( 'brand_name' ) ); ?></span>
							<span class="brand-sub"><?php echo esc_html( tg_mod( 'brand_sub' ) ); ?></span>
						</span>
					</a>
					<?php if ( tg_mod( 'footer_go' ) ) : ?><p class="f-go"><?php tg_e( 'footer_go' ); ?></p><?php endif; ?>
				</div>
				<div class="f-brand-bottom">
					<?php if ( tg_mod( 'newsletter_label' ) ) : ?>
					<p class="f-label"><?php echo esc_html( tg_mod( 'newsletter_label' ) ); ?></p>
					<form class="subscribe" id="subscribe" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" data-wp novalidate>
						<input type="hidden" name="action" value="tg_subscribe">
						<?php wp_nonce_field( 'tg_subscribe', 'tg_nonce' ); ?>
						<div class="hp-field" aria-hidden="true"><input name="tg_hp" tabindex="-1" autocomplete="off"></div>
						<div class="sub-field">
							<svg class="sub-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
							<label class="sr-only" for="s-email">Email address</label>
							<input id="s-email" name="email" type="email" placeholder="Your email address" autocomplete="email" required>
							<button type="submit" aria-label="Subscribe"><?php echo tg_icon( 'arrow', '2' ); // phpcs:ignore ?></button>
						</div>
						<p class="sub-note<?php echo '1' === $subbed ? ' is-ok' : ( '0' === $subbed ? ' is-error' : '' ); ?>" aria-live="polite"><?php
						if ( '1' === $subbed ) {
							echo 'Thank you. You are subscribed.';
						} elseif ( '0' === $subbed ) {
							echo 'Please enter a valid email address.';
						} else {
							echo esc_html( tg_mod( 'newsletter_note' ) );
						}
						?></p>
					</form>
					<?php endif; ?>
					<?php tg_social_icons( 'f-social' ); ?>
				</div>
			</div>
			<div>
				<h4>Useful Links</h4>
				<?php tg_footer_menu( 'footer_links' ); ?>
			</div>
			<div>
				<h4>Our Services</h4>
				<?php tg_footer_menu( 'footer_services' ); ?>
			</div>
			<div>
				<h4>Need Help?</h4>
				<?php if ( $phone ) : ?>
				<a class="f-phone" href="<?php echo esc_url( tg_tel(), array( 'tel' ) ); ?>">
					<?php echo tg_icon( 'phone' ); // phpcs:ignore ?>
					<?php echo esc_html( $phone ); ?>
				</a>
				<?php endif; ?>
				<ul>
					<?php if ( $addr ) : ?>
					<li>
						<details class="f-acc">
							<summary>Our Office <?php echo str_replace( '<svg ', '<svg class="chev" ', tg_icon( 'chevron', '2' ) ); // phpcs:ignore ?></summary>
							<p><?php echo nl2br( esc_html( str_replace( ', Dhaka', ",\nDhaka", $addr ) ) ); ?></p>
							<a class="f-more" href="<?php echo esc_url( 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( html_entity_decode( $addr, ENT_QUOTES, 'UTF-8' ) ) ); ?>" target="_blank" rel="noopener">Open in Maps →</a>
						</details>
					</li>
					<?php endif; ?>
					<?php if ( $email ) : ?>
					<li>
						<details class="f-acc">
							<summary>Email Us <?php echo str_replace( '<svg ', '<svg class="chev" ', tg_icon( 'chevron', '2' ) ); // phpcs:ignore ?></summary>
							<p><a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?></a></p>
						</details>
					</li>
					<?php endif; ?>
					<li><a href="<?php echo esc_url( tg_page_url( 'contact' ) ); ?>">Send an enquiry</a></li>
				</ul>
			</div>
		</div>
		<div class="footer-bottom">
			<span><?php echo esc_html( str_replace( '{year}', gmdate( 'Y' ), tg_mod( 'copyright' ) ) ); ?></span>
			<nav aria-label="Footer">
				<?php
				$locs = get_nav_menu_locations();
				$fb   = ! empty( $locs['footer_bottom'] ) ? wp_get_nav_menu_items( $locs['footer_bottom'] ) : array();
				if ( $fb ) {
					foreach ( $fb as $it ) {
						if ( ! $it->menu_item_parent ) {
							echo '<a href="' . esc_url( $it->url ) . '"' . ( $it->target ? ' target="_blank" rel="noopener"' : '' ) . '>' . esc_html( $it->title ) . '</a>';
						}
					}
				} else {
					echo '<a href="' . esc_url( home_url( '/' ) ) . '">Home</a><a href="' . esc_url( tg_page_url( 'contact' ) ) . '">Contact</a>';
				}
				?>
				<a href="#top">Back to top</a>
			</nav>
		</div>
	</div>
</footer>

<?php
if ( tg_mod( 'fab_show' ) ) :
	$fab = tg_mod( 'fab_link' ) ? tg_link( tg_mod( 'fab_link' ) ) : tg_whatsapp_url();
	if ( $fab ) :
		$is_wa = false !== strpos( $fab, 'wa.me' );
		?>
<a class="help-fab" href="<?php echo esc_url( $fab ); ?>"<?php echo $is_wa ? ' target="_blank" rel="noopener" aria-label="Need help? Chat on WhatsApp"' : ''; ?>>
	<?php echo $is_wa ? tg_icon( 'whatsapp' ) : tg_icon( 'phone' ); // phpcs:ignore ?>
	<span class="fab-label"><?php echo esc_html( tg_mod( 'fab_label' ) ); ?></span>
</a>
		<?php
	endif;
endif;
?>

<div class="modal" id="video-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-title">
	<div class="modal-box">
		<button class="modal-close" aria-label="Close"><?php echo tg_icon( 'close', '2' ); // phpcs:ignore ?></button>
		<div class="modal-video"></div>
		<div class="modal-text">
			<h3 id="modal-title"></h3>
			<div class="modal-body"></div>
		</div>
	</div>
</div>

<?php
global $tg_modals;
if ( is_array( $tg_modals ) ) {
	foreach ( $tg_modals as $mid => $m ) {
		printf( '<template id="%1$s" data-yt="%2$s" data-title="%3$s">%4$s</template>' . "\n", esc_attr( $mid ), esc_attr( $m[0] ), esc_attr( wp_strip_all_tags( $m[1] ) ), wp_kses_post( $m[2] ) );
	}
}
?>

<div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Photo viewer">
	<button class="lb-btn lb-close" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
	<button class="lb-btn lb-prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 4l-8 8 8 8"/></svg></button>
	<img alt="">
	<button class="lb-btn lb-next" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 4l8 8-8 8"/></svg></button>
	<div class="lb-count"></div>
</div>

<?php wp_footer(); ?>
</body>
</html>
