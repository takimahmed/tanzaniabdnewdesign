<?php
/**
 * Appearance → Tanzania Setup: one-click demo import, newsletter subscribers, quick help.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

add_action(
	'admin_menu',
	function () {
		add_theme_page( 'Tanzania Setup', 'Tanzania Setup', 'manage_options', 'tg-setup', 'tg_setup_page' );
	}
);

/** Reminder after the theme is switched on. */
add_action(
	'admin_notices',
	function () {
		if ( ! current_user_can( 'manage_options' ) || get_option( 'tg_imported' ) ) {
			return;
		}
		$screen = get_current_screen();
		if ( $screen && 'appearance_page_tg-setup' === $screen->id ) {
			return;
		}
		echo '<div class="notice notice-info"><p><b>Tanzania Gateway:</b> create the pages, menus and editable content in one click — <a href="' . esc_url( admin_url( 'themes.php?page=tg-setup' ) ) . '">Appearance → Tanzania Setup</a>.</p></div>';
	}
);

/** Title separator like the HTML version: "About — Tanzania: The Gateway to Africa". */
add_filter(
	'document_title_separator',
	function () {
		return '—';
	}
);

/** CSV download of subscribers. */
add_action(
	'admin_init',
	function () {
		if ( ! isset( $_GET['page'], $_GET['tg_csv'] ) || 'tg-setup' !== $_GET['page'] || ! current_user_can( 'manage_options' ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			return;
		}
		check_admin_referer( 'tg_csv' );
		$list = get_option( 'tg_subscribers', array() );
		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename=subscribers.csv' );
		$out = fopen( 'php://output', 'w' );
		fputcsv( $out, array( 'email', 'date' ) );
		foreach ( (array) $list as $email => $date ) {
			fputcsv( $out, array( $email, $date ) );
		}
		fclose( $out ); // phpcs:ignore
		exit;
	}
);

function tg_setup_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$log = array();
	if ( isset( $_POST['tg_import'] ) && check_admin_referer( 'tg_import' ) ) {
		$log = tg_run_import(
			array(
				'photos' => ! empty( $_POST['tg_photos'] ),
				'site'   => ! empty( $_POST['tg_site'] ),
			)
		);
	}
	if ( isset( $_POST['tg_unsub'] ) && check_admin_referer( 'tg_unsub' ) ) {
		$list = get_option( 'tg_subscribers', array() );
		unset( $list[ sanitize_email( wp_unslash( $_POST['tg_unsub'] ) ) ] );
		update_option( 'tg_subscribers', $list, false );
	}
	$subs = (array) get_option( 'tg_subscribers', array() );
	?>
	<div class="wrap">
		<h1>Tanzania Setup</h1>

		<?php if ( $log ) : ?>
		<div class="notice notice-success"><p><b>Done.</b></p><ul style="list-style:disc;margin-left:20px"><?php foreach ( $log as $l ) { echo '<li>' . esc_html( $l ) . '</li>'; } ?></ul><p><a class="button button-primary" href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank">View the site</a></p></div>
		<?php endif; ?>

		<div class="card" style="max-width:760px">
			<h2>1. Import the demo content</h2>
			<p>Creates the pages (Home, About, Services, Gallery, Videos, Contact, News), the menus, and turns the built-in services, albums, videos, city slides, experience names and timeline into lists you can edit. Lists that already have items are left alone, so running it again does not make copies.</p>
			<form method="post">
				<?php wp_nonce_field( 'tg_import' ); ?>
				<p><label><input type="checkbox" name="tg_photos" value="1" checked> Copy the photos (gallery and city slides) into the Media Library <small>(takes a minute)</small></label></p>
				<p><label><input type="checkbox" name="tg_site" value="1" checked> Set the site title and tagline</label></p>
				<p><button class="button button-primary button-hero" name="tg_import" value="1">Import demo content</button></p>
			</form>
		</div>

		<div class="card" style="max-width:760px">
			<h2>2. Where to change things</h2>
			<ul style="list-style:disc;margin-left:20px">
				<li><b>Texts, pictures, phone, email, social links, section order:</b> <a href="<?php echo esc_url( admin_url( 'customize.php?autofocus[panel]=tg_panel' ) ); ?>">Appearance → Customize → Tanzania Theme</a></li>
				<li><b>Logo and site icon:</b> Customize → Site Identity</li>
				<li><b>Services, photo albums, videos, slides, experience names, timeline, enquiries:</b> <a href="<?php echo esc_url( admin_url( 'admin.php?page=tg-content' ) ); ?>">Tanzania Site</a> menu</li>
				<li><b>Menus (top bar and footer):</b> <a href="<?php echo esc_url( admin_url( 'nav-menus.php' ) ); ?>">Appearance → Menus</a></li>
				<li><b>New page:</b> Pages → Add New. Write anything with blocks, and insert ready sections from the block inserter → Patterns → <i>Tanzania sections</i> (or type <code>[tg_section name="services"]</code>). Sections: <code><?php echo esc_html( implode( ', ', array_diff( array_keys( tg_section_names() ), array( 'content' ) ) ) ); ?></code>.</li>
				<li><b>Page header line:</b> the "Page header" box on the right of each page.</li>
				<li><b>News / blog:</b> Posts → Add New; they appear on the News page.</li>
				<li><b>Translations:</b> the English / বাংলা / 中文 menu translates the built-in texts. New texts you write show as written in every language; you can write them in Bangla directly.</li>
			</ul>
		</div>

		<div class="card" style="max-width:760px">
			<h2>3. Newsletter subscribers (<?php echo count( $subs ); ?>)</h2>
			<?php if ( $subs ) : ?>
			<p><a class="button" href="<?php echo esc_url( wp_nonce_url( admin_url( 'themes.php?page=tg-setup&tg_csv=1' ), 'tg_csv' ) ); ?>">Download CSV</a></p>
			<table class="widefat striped"><thead><tr><th>Email</th><th>Date</th><th></th></tr></thead><tbody>
			<?php foreach ( $subs as $email => $date ) : ?>
				<tr><td><?php echo esc_html( $email ); ?></td><td><?php echo esc_html( $date ); ?></td><td><form method="post" style="margin:0"><?php wp_nonce_field( 'tg_unsub' ); ?><button class="button-link" name="tg_unsub" value="<?php echo esc_attr( $email ); ?>">Remove</button></form></td></tr>
			<?php endforeach; ?>
			</tbody></table>
			<?php else : ?>
			<p>No sign-ups yet. They appear here when someone uses the newsletter box in the footer.</p>
			<?php endif; ?>
		</div>
	</div>
	<?php
}

/** Copies a theme image into the Media Library once and returns its ID. */
function tg_import_image( $rel, $title = '' ) {
	$path = get_template_directory() . '/assets/img/' . $rel;
	if ( ! file_exists( $path ) ) {
		return 0;
	}
	$found = get_posts(
		array(
			'post_type'      => 'attachment',
			'post_status'    => 'any',
			'meta_key'       => '_tg_source', // phpcs:ignore
			'meta_value'     => $rel, // phpcs:ignore
			'fields'         => 'ids',
			'posts_per_page' => 1,
		)
	);
	if ( $found ) {
		return (int) $found[0];
	}
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$tmp = wp_tempnam( basename( $path ) );
	if ( ! $tmp || ! copy( $path, $tmp ) ) {
		return 0;
	}
	$id = media_handle_sideload( array( 'name' => basename( $path ), 'tmp_name' => $tmp ), 0, $title );
	if ( is_wp_error( $id ) ) {
		@unlink( $tmp ); // phpcs:ignore
		return 0;
	}
	update_post_meta( $id, '_tg_source', $rel );
	if ( $title ) {
		update_post_meta( $id, '_wp_attachment_image_alt', $title );
	}
	return (int) $id;
}

/** True when a list already has items (then the importer leaves it alone). */
function tg_has_items( $type ) {
	return (bool) get_posts( array( 'post_type' => $type, 'post_status' => 'any', 'posts_per_page' => 1, 'fields' => 'ids' ) );
}

/** Creates a page if no page with that slug exists. */
function tg_make_page( $slug, $title, $content, $lead = '', $meta = array() ) {
	$p = get_page_by_path( $slug );
	if ( $p ) {
		return array( $p->ID, false );
	}
	$id = wp_insert_post(
		array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_name'    => $slug,
			'post_title'   => $title,
			'post_content' => $content,
		)
	);
	if ( $id && ! is_wp_error( $id ) ) {
		if ( $lead ) {
			update_post_meta( $id, '_tg_lead', $lead );
		}
		foreach ( $meta as $k => $v ) {
			update_post_meta( $id, $k, $v );
		}
		return array( $id, true );
	}
	return array( 0, false );
}

/** Block markup for a section shortcode. */
function tg_sc( $name, $first = false ) {
	return '<!-- wp:shortcode -->[tg_section name="' . $name . '"' . ( $first ? ' first="yes"' : '' ) . ']<!-- /wp:shortcode -->' . "\n\n";
}

function tg_run_import( $opt ) {
	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 600 ); // phpcs:ignore
	}
	$log = array();

	// Lists.
	if ( ! tg_has_items( 'tg_service' ) ) {
		foreach ( tg_default_services() as $i => $s ) {
			$id = wp_insert_post( array( 'post_type' => 'tg_service', 'post_status' => 'publish', 'post_title' => $s[0], 'post_content' => $s[1], 'menu_order' => $i + 1 ) );
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_tg_icon', $s[2] );
				update_post_meta( $id, '_tg_group', $s[3] );
				update_post_meta( $id, '_tg_strip', $s[4] );
			}
		}
		$log[] = 'Services: ' . count( tg_default_services() ) . ' added.';
	}
	if ( ! tg_has_items( 'tg_partner' ) ) {
		foreach ( tg_default_partners() as $i => $n ) {
			wp_insert_post( array( 'post_type' => 'tg_partner', 'post_status' => 'publish', 'post_title' => $n, 'menu_order' => $i + 1 ) );
		}
		$log[] = 'Experience strip: ' . count( tg_default_partners() ) . ' names added.';
	}
	if ( ! tg_has_items( 'tg_milestone' ) ) {
		foreach ( tg_default_milestones() as $i => $m ) {
			wp_insert_post( array( 'post_type' => 'tg_milestone', 'post_status' => 'publish', 'post_title' => $m[0], 'post_content' => $m[1], 'menu_order' => $i + 1 ) );
		}
		$log[] = 'Timeline: ' . count( tg_default_milestones() ) . ' steps added.';
	}
	if ( ! tg_has_items( 'tg_video' ) ) {
		foreach ( tg_default_videos() as $i => $v ) {
			$id = wp_insert_post(
				array(
					'post_type'    => 'tg_video',
					'post_status'  => 'publish',
					'post_title'   => $v[0],
					'post_excerpt' => $v[1],
					'post_content' => $v[5],
					'menu_order'   => $i + 1,
				)
			);
			if ( $id && ! is_wp_error( $id ) ) {
				update_post_meta( $id, '_tg_yt', $v[2] );
				update_post_meta( $id, '_tg_highlight', $v[3] ? '1' : '' );
				update_post_meta( $id, '_tg_button', $v[4] );
			}
		}
		$log[] = 'Videos: ' . count( tg_default_videos() ) . ' added.';
	}
	if ( $opt['photos'] ) {
		if ( ! tg_has_items( 'tg_slide' ) ) {
			$n = 0;
			foreach ( tg_default_slides() as $i => $s ) {
				$img = tg_import_image( $s[0], $s[1] );
				if ( ! $img ) {
					continue;
				}
				$id = wp_insert_post( array( 'post_type' => 'tg_slide', 'post_status' => 'publish', 'post_title' => $s[1], 'menu_order' => $i + 1 ) );
				if ( $id && ! is_wp_error( $id ) ) {
					set_post_thumbnail( $id, $img );
					$n++;
				}
			}
			$log[] = 'City slides: ' . $n . ' added.';
		}
		if ( ! tg_has_items( 'tg_album' ) ) {
			foreach ( tg_default_albums() as $i => $a ) {
				$ids = array();
				foreach ( $a['photos'] as $k => $p ) {
					$img = tg_import_image( 'gallery/' . $p . '.jpg', $a['title'] . ', photo ' . ( $k + 1 ) );
					if ( $img ) {
						$ids[] = $img;
					}
				}
				if ( ! $ids ) {
					$log[] = 'Album "' . $a['title'] . '": no photos could be copied, skipped (the built-in photos still show).';
					continue;
				}
				$id = wp_insert_post( array( 'post_type' => 'tg_album', 'post_status' => 'publish', 'post_title' => $a['title'], 'menu_order' => $i + 1 ) );
				if ( $id && ! is_wp_error( $id ) ) {
					update_post_meta( $id, '_tg_photos', implode( ',', $ids ) );
					update_post_meta( $id, '_tg_desc', $a['desc'] );
				}
				$log[] = 'Album "' . $a['title'] . '": ' . count( $ids ) . ' photos.';
			}
		}
	} else {
		$log[] = 'Photos skipped: the gallery and slider keep showing the built-in photos until you add your own.';
	}

	// Pages.
	$pages = array(
		'home'     => array( 'Home', '', '' ),
		'about'    => array( 'About', tg_sc( 'statement' ) . tg_sc( 'trust' ) . tg_sc( 'quote' ) . tg_sc( 'bio' ) . tg_sc( 'journey' ) . tg_sc( 'why' ), 'Engineer, Project Manager and bridge between Bangladesh and Africa' ),
		'services' => array( 'Services', tg_sc( 'services', true ), 'Practical help for travellers, students, entrepreneurs and institutions going to Tanzania and the rest of Africa' ),
		'gallery'  => array( 'Gallery', tg_sc( 'gallery', true ), 'Travel in Tanzania and West Africa, and meetings with entrepreneurs in Bangladesh' ),
		'videos'   => array( 'Videos', tg_sc( 'videos', true ) . tg_sc( 'interview' ), 'Videos about life, business and travel across the continent' ),
		'contact'  => array( 'Contact', tg_sc( 'contact' ), 'Call, email or visit the Dhaka office. Tell us where you want to go and what you need.' ),
		'news'     => array( 'News', '', 'Updates on visas, travel and business in Africa' ),
	);
	$ids     = array();
	$created = array();
	foreach ( $pages as $slug => $p ) {
		$r            = tg_make_page( $slug, $p[0], $p[1], $p[2], 'contact' === $slug ? array( '_tg_overlap' => '1' ) : array() );
		$ids[ $slug ] = $r[0];
		if ( $r[1] ) {
			$created[] = $p[0];
		}
	}
	$log[] = $created ? 'Pages created: ' . implode( ', ', $created ) . '.' : 'Pages already existed.';

	if ( $ids['home'] ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $ids['home'] );
	}
	if ( $ids['news'] ) {
		update_option( 'page_for_posts', $ids['news'] );
	}

	// Menus.
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	if ( empty( $locations['primary'] ) ) {
		$menu = wp_create_nav_menu( 'Main menu' );
		if ( ! is_wp_error( $menu ) ) {
			foreach ( array( 'home', 'about', 'services', 'gallery', 'videos', 'contact' ) as $i => $slug ) {
				if ( $ids[ $slug ] ) {
					wp_update_nav_menu_item( $menu, 0, array( 'menu-item-object-id' => $ids[ $slug ], 'menu-item-object' => 'page', 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish', 'menu-item-position' => $i + 1 ) );
				}
			}
			$locations['primary'] = $menu;
			$log[]                = 'Main menu created.';
		}
	}
	if ( empty( $locations['footer_links'] ) ) {
		$menu = wp_create_nav_menu( 'Footer: Useful Links' );
		if ( ! is_wp_error( $menu ) ) {
			$items = array(
				array( 'About', tg_page_url( 'about' ) ),
				array( 'Our Journey', tg_page_url( 'about' ) . '#journey' ),
				array( 'Services', tg_page_url( 'services' ) ),
				array( 'Gallery', tg_page_url( 'gallery' ) ),
				array( 'Videos', tg_page_url( 'videos' ) ),
				array( 'News', tg_page_url( 'news' ) ),
				array( 'Get a quote', add_query_arg( 'topic', 'quote', tg_page_url( 'contact' ) ) ),
			);
			foreach ( $items as $i => $it ) {
				wp_update_nav_menu_item( $menu, 0, array( 'menu-item-title' => $it[0], 'menu-item-url' => $it[1], 'menu-item-type' => 'custom', 'menu-item-status' => 'publish', 'menu-item-position' => $i + 1 ) );
			}
			$locations['footer_links'] = $menu;
			$log[]                     = 'Footer menu created. "Our Services" in the footer follows the Services list automatically (or assign a menu to it).';
		}
	}
	set_theme_mod( 'nav_menu_locations', $locations );

	if ( $opt['site'] ) {
		update_option( 'blogname', 'Tanzania: The Gateway to Africa' );
		update_option( 'blogdescription', 'Visa, travel, investment and development consultancy between Bangladesh and Africa.' );
		$log[] = 'Site title and tagline set.';
	}

	update_option( 'tg_imported', current_time( 'mysql' ) );
	flush_rewrite_rules();
	return $log;
}
