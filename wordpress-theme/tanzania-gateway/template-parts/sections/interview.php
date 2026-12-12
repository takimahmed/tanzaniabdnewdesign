<?php
/**
 * Big interview video.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$yt = tg_yt_id( tg_mod( 'interview_yt' ) );
if ( ! $yt ) {
	return;
}
$title = tg_mod( 'interview_title' );
tg_register_modal( 'v-interview', $yt, $title, '<div' . tg_lang_attr( tg_mod( 'interview_text' ) ) . '>' . tg_paragraphs( tg_mod( 'interview_text' ) ) . '</div>' );
?>
<section class="feature-video">
	<div class="wrap">
		<div class="video-hero reveal">
			<button class="yt yt-big" data-modal="v-interview" style="background-image:url(https://i.ytimg.com/vi/<?php echo esc_attr( $yt ); ?>/maxresdefault.jpg), url(https://i.ytimg.com/vi/<?php echo esc_attr( $yt ); ?>/hqdefault.jpg)" aria-label="<?php echo esc_attr( 'Play video: ' . wp_strip_all_tags( $title ) ); ?>">
				<span class="play-center"><?php echo tg_icon( 'play' ); // phpcs:ignore ?></span>
				<?php if ( tg_mod( 'interview_caption' ) ) : ?><span class="video-caption"><span<?php echo tg_lang_attr( tg_mod( 'interview_caption' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'interview_caption' ) ); ?></span></span><?php endif; ?>
			</button>
		</div>
	</div>
</section>
