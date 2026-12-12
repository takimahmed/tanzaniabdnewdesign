<?php
/**
 * Header: floating menu bar.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'tanzania-gateway' ); ?></a>

<header class="site-header" id="top">
	<div class="header-bar">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) . ' — home' ); ?>">
			<?php
			$logo_id = get_theme_mod( 'custom_logo' );
			$logo    = $logo_id ? wp_get_attachment_image_url( $logo_id, 'medium' ) : tg_asset( 'coat-of-arms.png' );
			?>
			<img src="<?php echo esc_url( $logo ); ?>" alt="" width="44" height="44">
			<span class="brand-text">
				<span class="brand-name"><?php echo esc_html( tg_mod( 'brand_name' ) ); ?></span>
				<?php if ( tg_mod( 'brand_sub' ) ) : ?><span class="brand-sub"><?php echo esc_html( tg_mod( 'brand_sub' ) ); ?></span><?php endif; ?>
			</span>
		</a>

		<nav class="nav" id="site-nav" aria-label="Main">
			<?php tg_primary_menu(); ?>
		</nav>

		<div class="header-actions">
			<?php if ( tg_mod( 'show_header_phone' ) && tg_mod( 'phone' ) ) : ?>
			<a class="header-phone" href="<?php echo esc_url( tg_tel(), array( 'tel' ) ); ?>">
				<?php echo tg_icon( 'phone' ); // phpcs:ignore ?>
				<?php echo esc_html( tg_mod( 'phone' ) ); ?>
			</a>
			<?php endif; ?>
			<?php if ( tg_mod( 'quote_label' ) ) : ?>
			<a class="pill pill-brand" href="<?php echo esc_url( tg_link( tg_mod( 'quote_link' ) ) ); ?>"<?php echo false !== strpos( (string) tg_mod( 'quote_link' ), 'topic=quote' ) ? ' data-topic="quote"' : ''; ?>><?php echo esc_html( tg_mod( 'quote_label' ) ); ?></a>
			<?php endif; ?>
			<?php if ( tg_mod( 'show_lang' ) ) : ?>
			<div class="lang-switch" data-lang-switch data-i18n-skip>
				<button class="lang-toggle" type="button" lang="en" aria-haspopup="true" aria-expanded="false" aria-controls="lang-menu" aria-label="Language: English">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9s1.2-6.4 3.8-9z"/></svg>
					<span class="lt-long">English</span><span class="lt-short">EN</span>
					<svg class="lt-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
				</button>
				<ul class="lang-menu" id="lang-menu" hidden>
					<li><button type="button" data-lang="en" lang="en">English</button></li>
					<li><button type="button" data-lang="bn" lang="bn">বাংলা</button></li>
					<li><button type="button" data-lang="zh" lang="zh">中文</button></li>
				</ul>
			</div>
			<?php endif; ?>
			<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span></span></button>
		</div>
	</div>
</header>

<main id="main">
