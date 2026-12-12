<?php
/**
 * Stories from Africa: video cards, follow row and featured person.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

$cards = array();
foreach ( tg_items( 'tg_video' ) as $v ) {
	$yt = tg_yt_id( get_post_meta( $v->ID, '_tg_yt', true ) );
	if ( ! $yt ) {
		continue;
	}
	$cards[] = array(
		'id'    => 'v-' . $v->ID,
		'yt'    => $yt,
		'title' => tg_title( $v ),
		'text'  => has_excerpt( $v ) ? get_the_excerpt( $v ) : '',
		'hl'    => (bool) get_post_meta( $v->ID, '_tg_highlight', true ),
		'btn'   => get_post_meta( $v->ID, '_tg_button', true ),
		'body'  => '<div' . tg_lang_attr( $v->post_content ) . '>' . wpautop( wp_kses_post( $v->post_content ) ) . '</div>',
		'thumb' => get_the_post_thumbnail_url( $v, 'large' ),
	);
}
if ( ! $cards ) {
	foreach ( tg_default_videos() as $i => $v ) {
		$cards[] = array(
			'id'    => 'v-default-' . $i,
			'yt'    => $v[2],
			'title' => $v[0],
			'text'  => $v[1],
			'hl'    => (bool) $v[3],
			'btn'   => $v[4],
			'body'  => '<div' . tg_lang_attr( $v[5] ) . '>' . tg_paragraphs( $v[5] ) . '</div>',
			'thumb' => '',
		);
	}
}
?>
<section class="section videos-sec<?php echo esc_attr( tg_first_class( $args ) ); ?>" id="videos">
	<div class="wrap">
		<?php tg_sec_title( 'videos_title', 'videos_intro', 'stories-title' ); ?>

		<?php if ( $cards ) : ?>
		<div class="news-grid reveal">
			<?php
			foreach ( $cards as $c ) :
				tg_register_modal( $c['id'], $c['yt'], $c['title'], $c['body'] );
				$thumb = $c['thumb'] ? $c['thumb'] : 'https://i.ytimg.com/vi/' . $c['yt'] . '/hqdefault.jpg';
				$btn   = $c['btn'] ? $c['btn'] : ( $c['hl'] ? 'Watch & read' : 'Watch video' );
				?>
			<article class="news<?php echo $c['hl'] ? ' news-featured' : ''; ?>">
				<div class="thumb" style="background-image:url(<?php echo esc_url( $thumb ); ?>)"></div>
				<h3<?php echo tg_lang_attr( $c['title'] ); // phpcs:ignore ?>><?php echo esc_html( $c['title'] ); ?></h3>
				<?php if ( $c['text'] ) : ?><p<?php echo tg_lang_attr( $c['text'] ); // phpcs:ignore ?>><?php echo esc_html( $c['text'] ); ?></p><?php endif; ?>
				<button class="pill <?php echo $c['hl'] ? 'pill-white' : 'pill-outline'; ?>" data-modal="<?php echo esc_attr( $c['id'] ); ?>"><?php echo esc_html( $btn ); ?></button>
			</article>
			<?php endforeach; ?>
		</div>
		<?php endif; ?>

		<?php if ( tg_mod( 'videos_follow_btn' ) ) : ?>
		<div class="videos-follow reveal">
			<p><?php echo esc_html( tg_mod( 'videos_follow' ) ); ?></p>
			<?php tg_pill_arrow( tg_mod( 'videos_follow_url' ), tg_mod( 'videos_follow_btn' ), 'pill-white', ' target="_blank" rel="noopener"' ); ?>
		</div>
		<?php endif; ?>

		<?php if ( tg_mod( 'person_show' ) && tg_mod( 'person_name' ) ) : ?>
		<aside class="featured-person reveal">
			<?php if ( tg_img( 'person_img' ) ) : ?><img src="<?php echo esc_url( tg_img( 'person_img' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'person_name' ) ); ?>" width="559" height="505" loading="lazy"><?php endif; ?>
			<div>
				<?php if ( tg_mod( 'person_tag' ) ) : ?><span class="tag tag-light"><?php echo esc_html( tg_mod( 'person_tag' ) ); ?></span><?php endif; ?>
				<h3><?php echo esc_html( tg_mod( 'person_name' ) ); ?></h3>
				<p><?php echo esc_html( tg_mod( 'person_text' ) ); ?></p>
			</div>
		</aside>
		<?php endif; ?>
	</div>
</section>
