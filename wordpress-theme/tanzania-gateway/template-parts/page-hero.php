<?php
/**
 * Green page header with breadcrumbs, title and an optional line under it.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

$title   = '';
$lead    = '';
$crumbs  = array();
$overlap = false;

if ( is_singular() ) {
	$id      = get_queried_object_id();
	$title   = get_the_title( $id );
	$lead    = is_page() ? get_post_meta( $id, '_tg_lead', true ) : '';
	$overlap = is_page() && get_post_meta( $id, '_tg_overlap', true );
	if ( ! $lead && has_excerpt( $id ) && is_page() ) {
		$lead = get_the_excerpt( $id );
	}
	if ( is_page() ) {
		foreach ( array_reverse( get_post_ancestors( $id ) ) as $a ) {
			$crumbs[] = array( get_the_title( $a ), get_permalink( $a ) );
		}
	} elseif ( 'post' === get_post_type( $id ) ) {
		$blog = get_option( 'page_for_posts' );
		if ( $blog ) {
			$crumbs[] = array( get_the_title( $blog ), get_permalink( $blog ) );
		}
		$lead = get_the_date( '', $id );
	}
} elseif ( is_home() ) {
	$blog  = get_option( 'page_for_posts' );
	$title = $blog ? get_the_title( $blog ) : 'News';
	$lead  = $blog ? get_post_meta( $blog, '_tg_lead', true ) : '';
} elseif ( is_search() ) {
	/* translators: %s: search words */
	$title = sprintf( __( 'Search: %s', 'tanzania-gateway' ), get_search_query() );
} elseif ( is_404() ) {
	$title = __( 'Page not found', 'tanzania-gateway' );
	$lead  = __( 'The page you are looking for has moved or no longer exists.', 'tanzania-gateway' );
} elseif ( is_archive() ) {
	$title = wp_strip_all_tags( get_the_archive_title() );
	$lead  = wp_strip_all_tags( get_the_archive_description() );
}
?>
<section class="page-hero<?php echo $overlap ? ' page-hero--overlap' : ''; ?>">
	<div class="wrap">
		<nav class="crumbs" aria-label="Breadcrumb"><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a><?php foreach ( $crumbs as $c ) : ?><span aria-hidden="true">/</span><a href="<?php echo esc_url( $c[1] ); ?>"><?php echo esc_html( $c[0] ); ?></a><?php endforeach; ?><span aria-hidden="true">/</span><span aria-current="page"><?php echo esc_html( wp_strip_all_tags( $title ) ); ?></span></nav>
		<h1<?php echo tg_lang_attr( $title ); // phpcs:ignore ?>><?php echo esc_html( wp_strip_all_tags( $title ) ); ?></h1>
		<?php if ( $lead ) : ?><p<?php echo tg_lang_attr( $lead ); // phpcs:ignore ?>><?php echo esc_html( $lead ); ?></p><?php endif; ?>
	</div>
</section>
