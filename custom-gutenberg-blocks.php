<?php
/**
 * Plugin Name: Custom Gutenberg Blocks
 * Description: Five polished native Gutenberg blocks: CTA Banner, Testimonial, Stats Grid, Notice, and Feature Grid.
 * Version: 1.0.0
 * Requires at least: 6.3
 * Requires PHP: 7.4
 * Author: Your Company
 * License: GPL-2.0-or-later
 * Text Domain: custom-gutenberg-blocks
 */

defined( 'ABSPATH' ) || exit;

define( 'CGB_VERSION', '1.0.0' );
define( 'CGB_PATH', plugin_dir_path( __FILE__ ) );
define( 'CGB_URL', plugin_dir_url( __FILE__ ) );

function cgb_register_blocks() {
    wp_register_script(
        'cgb-editor',
        CGB_URL . 'assets/blocks.js',
        array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-i18n' ),
        CGB_VERSION,
        true
    );

    wp_register_style( 'cgb-style', CGB_URL . 'assets/blocks.css', array(), CGB_VERSION );
    wp_register_style( 'cgb-editor-style', CGB_URL . 'assets/editor.css', array( 'wp-edit-blocks' ), CGB_VERSION );

    foreach ( array( 'cta-banner', 'testimonial', 'stats-grid', 'notice', 'feature-grid' ) as $block ) {
        register_block_type( CGB_PATH . 'blocks/' . $block );
    }
}
add_action( 'init', 'cgb_register_blocks' );

function cgb_register_category( $categories ) {
    return array_merge(
        array(
            array(
                'slug'  => 'cgb-blocks',
                'title' => __( 'Custom Blocks', 'custom-gutenberg-blocks' ),
                'icon'  => 'layout',
            ),
        ),
        $categories
    );
}
add_filter( 'block_categories_all', 'cgb_register_category' );
