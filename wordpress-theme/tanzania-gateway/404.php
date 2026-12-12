<?php
/**
 * Page not found.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
get_header();
get_template_part( 'template-parts/top-stage', null, array( 'hero' => 'page' ) );
?>
<section class="section page-first">
	<div class="wrap entry-narrow empty-state">
		<p><?php esc_html_e( 'Try a search, or go back to the home page.', 'tanzania-gateway' ); ?></p>
		<?php get_search_form(); ?>
		<p><?php tg_pill_arrow( home_url( '/' ), __( 'Back to home', 'tanzania-gateway' ), 'pill-brand' ); ?></p>
	</div>
</section>
<?php
get_footer();
