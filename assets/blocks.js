( function ( blocks, element, blockEditor, components, i18n ) {
    'use strict';

    const el = element.createElement;
    const Fragment = element.Fragment;
    const register = blocks.registerBlockType;
    const RichText = blockEditor.RichText;
    const InspectorControls = blockEditor.InspectorControls;
    const useBlockProps = blockEditor.useBlockProps;
    const PanelBody = components.PanelBody;
    const SelectControl = components.SelectControl;
    const TextControl = components.TextControl;
    const ToggleControl = components.ToggleControl;
    const RangeControl = components.RangeControl;
    const Button = components.Button;
    const __ = i18n.__;

    register( 'cgb/cta-banner', {
        title: __( 'CTA Banner', 'custom-gutenberg-blocks' ), icon: 'megaphone', category: 'cgb-blocks',
        edit: function ( props ) {
            const a = props.attributes;
            const set = props.setAttributes;
            return el( Fragment, null,
                el( InspectorControls, null,
                    el( PanelBody, { title: __( 'Banner settings', 'custom-gutenberg-blocks' ) },
                        el( SelectControl, { label: 'Color theme', value: a.theme, options: [ { label: 'Navy', value: 'navy' }, { label: 'Indigo', value: 'indigo' }, { label: 'Sand', value: 'sand' } ], onChange: function ( value ) { set( { theme: value } ); } } ),
                        el( TextControl, { label: 'Button URL', value: a.buttonUrl, onChange: function ( value ) { set( { buttonUrl: value } ); } } )
                    )
                ),
                el( 'section', useBlockProps( { className: 'cgb-cta cgb-cta--' + a.theme } ),
                    el( RichText, { tagName: 'p', className: 'cgb-eyebrow', value: a.eyebrow, onChange: function ( value ) { set( { eyebrow: value } ); } } ),
                    el( RichText, { tagName: 'h2', value: a.heading, onChange: function ( value ) { set( { heading: value } ); } } ),
                    el( RichText, { tagName: 'p', className: 'cgb-cta__text', value: a.text, onChange: function ( value ) { set( { text: value } ); } } ),
                    el( RichText, { tagName: 'span', className: 'cgb-button', value: a.buttonText, onChange: function ( value ) { set( { buttonText: value } ); } } )
                )
            );
        },
        save: function ( props ) {
            const a = props.attributes;
            return el( 'section', useBlockProps.save( { className: 'cgb-cta cgb-cta--' + a.theme } ),
                el( RichText.Content, { tagName: 'p', className: 'cgb-eyebrow', value: a.eyebrow } ),
                el( RichText.Content, { tagName: 'h2', value: a.heading } ),
                el( RichText.Content, { tagName: 'p', className: 'cgb-cta__text', value: a.text } ),
                el( RichText.Content, { tagName: 'a', className: 'cgb-button', href: a.buttonUrl, value: a.buttonText } )
            );
        }
    } );

    register( 'cgb/testimonial', {
        title: __( 'Testimonial', 'custom-gutenberg-blocks' ), icon: 'format-quote', category: 'cgb-blocks',
        edit: function ( props ) {
            const a = props.attributes;
            const set = props.setAttributes;
            return el( Fragment, null,
                el( InspectorControls, null,
                    el( PanelBody, { title: 'Testimonial settings' },
                        el( SelectControl, { label: 'Style', value: a.style, options: [ { label: 'Light', value: 'light' }, { label: 'Dark', value: 'dark' }, { label: 'Accent', value: 'accent' } ], onChange: function ( value ) { set( { style: value } ); } } ),
                        el( RangeControl, { label: 'Rating', value: a.rating, min: 1, max: 5, onChange: function ( value ) { set( { rating: value } ); } } )
                    )
                ),
                el( 'figure', useBlockProps( { className: 'cgb-testimonial cgb-testimonial--' + a.style } ),
                    el( 'div', { className: 'cgb-rating', 'aria-label': a.rating + ' out of 5 stars' }, '★'.repeat( a.rating ) ),
                    el( RichText, { tagName: 'blockquote', value: a.quote, onChange: function ( value ) { set( { quote: value } ); } } ),
                    el( 'figcaption', null,
                        el( RichText, { tagName: 'strong', value: a.name, onChange: function ( value ) { set( { name: value } ); } } ),
                        el( RichText, { tagName: 'span', value: a.role, onChange: function ( value ) { set( { role: value } ); } } )
                    )
                )
            );
        },
        save: function ( props ) {
            const a = props.attributes;
            return el( 'figure', useBlockProps.save( { className: 'cgb-testimonial cgb-testimonial--' + a.style } ),
                el( 'div', { className: 'cgb-rating', 'aria-label': a.rating + ' out of 5 stars' }, '★'.repeat( a.rating ) ),
                el( RichText.Content, { tagName: 'blockquote', value: a.quote } ),
                el( 'figcaption', null,
                    el( RichText.Content, { tagName: 'strong', value: a.name } ),
                    el( RichText.Content, { tagName: 'span', value: a.role } )
                )
            );
        }
    } );

    register( 'cgb/stats-grid', {
        title: __( 'Stats Grid', 'custom-gutenberg-blocks' ), icon: 'chart-bar', category: 'cgb-blocks',
        edit: function ( props ) {
            const a = props.attributes;
            const set = props.setAttributes;
            function update( index, key, value ) { set( { items: a.items.map( function ( item, i ) { return i === index ? Object.assign( {}, item, { [ key ]: value } ) : item; } ) } ); }
            return el( 'section', useBlockProps( { className: 'cgb-stats' } ),
                el( RichText, { tagName: 'h2', value: a.heading, onChange: function ( value ) { set( { heading: value } ); } } ),
                el( 'div', { className: 'cgb-stats__grid' }, a.items.map( function ( item, index ) {
                    return el( 'div', { className: 'cgb-stat', key: index },
                        el( RichText, { tagName: 'strong', value: item.value, onChange: function ( value ) { update( index, 'value', value ); } } ),
                        el( RichText, { tagName: 'span', value: item.label, onChange: function ( value ) { update( index, 'label', value ); } } ),
                        a.items.length > 1 && el( Button, { isDestructive: true, size: 'small', onClick: function () { set( { items: a.items.filter( function ( _, i ) { return i !== index; } ) } ); } }, 'Remove' )
                    );
                } ) ),
                a.items.length < 6 && el( Button, { variant: 'secondary', onClick: function () { set( { items: a.items.concat( [ { value: '100%', label: 'New metric' } ] ) } ); } }, 'Add statistic' )
            );
        },
        save: function ( props ) {
            const a = props.attributes;
            return el( 'section', useBlockProps.save( { className: 'cgb-stats' } ),
                el( RichText.Content, { tagName: 'h2', value: a.heading } ),
                el( 'div', { className: 'cgb-stats__grid' }, a.items.map( function ( item, index ) { return el( 'div', { className: 'cgb-stat', key: index }, el( RichText.Content, { tagName: 'strong', value: item.value } ), el( RichText.Content, { tagName: 'span', value: item.label } ) ); } ) )
            );
        }
    } );

    register( 'cgb/notice', {
        title: __( 'Notice', 'custom-gutenberg-blocks' ), icon: 'info-outline', category: 'cgb-blocks',
        edit: function ( props ) {
            const a = props.attributes;
            const set = props.setAttributes;
            const icon = a.type === 'success' ? '✓' : a.type === 'warning' ? '!' : a.type === 'error' ? '×' : 'i';
            return el( Fragment, null,
                el( InspectorControls, null, el( PanelBody, { title: 'Notice settings' },
                    el( SelectControl, { label: 'Notice type', value: a.type, options: [ { label: 'Information', value: 'info' }, { label: 'Success', value: 'success' }, { label: 'Warning', value: 'warning' }, { label: 'Error', value: 'error' } ], onChange: function ( value ) { set( { type: value } ); } } ),
                    el( ToggleControl, { label: 'Show dismiss control', checked: a.dismissible, onChange: function ( value ) { set( { dismissible: value } ); } } )
                ) ),
                el( 'aside', useBlockProps( { className: 'cgb-notice cgb-notice--' + a.type, role: a.type === 'error' ? 'alert' : 'status' } ),
                    el( 'span', { className: 'cgb-notice__icon', 'aria-hidden': 'true' }, icon ),
                    el( 'div', null, el( RichText, { tagName: 'strong', value: a.title, onChange: function ( value ) { set( { title: value } ); } } ), el( RichText, { tagName: 'p', value: a.message, onChange: function ( value ) { set( { message: value } ); } } ) ),
                    a.dismissible && el( 'span', { className: 'cgb-notice__close', 'aria-hidden': 'true' }, '×' )
                )
            );
        },
        save: function ( props ) {
            const a = props.attributes;
            const icon = a.type === 'success' ? '✓' : a.type === 'warning' ? '!' : a.type === 'error' ? '×' : 'i';
            return el( 'aside', useBlockProps.save( { className: 'cgb-notice cgb-notice--' + a.type, role: a.type === 'error' ? 'alert' : 'status' } ),
                el( 'span', { className: 'cgb-notice__icon', 'aria-hidden': 'true' }, icon ),
                el( 'div', null, el( RichText.Content, { tagName: 'strong', value: a.title } ), el( RichText.Content, { tagName: 'p', value: a.message } ) ),
                a.dismissible && el( 'span', { className: 'cgb-notice__close', 'aria-hidden': 'true' }, '×' )
            );
        }
    } );

    register( 'cgb/feature-grid', {
        title: __( 'Feature Grid', 'custom-gutenberg-blocks' ), icon: 'grid-view', category: 'cgb-blocks',
        edit: function ( props ) {
            const a = props.attributes;
            const set = props.setAttributes;
            function update( index, key, value ) { set( { items: a.items.map( function ( item, i ) { return i === index ? Object.assign( {}, item, { [ key ]: value } ) : item; } ) } ); }
            return el( 'section', useBlockProps( { className: 'cgb-features' } ),
                el( RichText, { tagName: 'p', className: 'cgb-eyebrow', value: a.eyebrow, onChange: function ( value ) { set( { eyebrow: value } ); } } ),
                el( RichText, { tagName: 'h2', value: a.heading, onChange: function ( value ) { set( { heading: value } ); } } ),
                el( 'div', { className: 'cgb-features__grid' }, a.items.map( function ( item, index ) {
                    return el( 'article', { className: 'cgb-feature', key: index },
                        el( RichText, { tagName: 'span', className: 'cgb-feature__number', value: item.number, onChange: function ( value ) { update( index, 'number', value ); } } ),
                        el( RichText, { tagName: 'h3', value: item.title, onChange: function ( value ) { update( index, 'title', value ); } } ),
                        el( RichText, { tagName: 'p', value: item.text, onChange: function ( value ) { update( index, 'text', value ); } } ),
                        a.items.length > 1 && el( Button, { isDestructive: true, size: 'small', onClick: function () { set( { items: a.items.filter( function ( _, i ) { return i !== index; } ) } ); } }, 'Remove' )
                    );
                } ) ),
                a.items.length < 6 && el( Button, { variant: 'secondary', onClick: function () { const n = a.items.length + 1; set( { items: a.items.concat( [ { number: String( n ).padStart( 2, '0' ), title: 'New feature', text: 'Describe what makes this feature valuable.' } ] ) } ); } }, 'Add feature' )
            );
        },
        save: function ( props ) {
            const a = props.attributes;
            return el( 'section', useBlockProps.save( { className: 'cgb-features' } ),
                el( RichText.Content, { tagName: 'p', className: 'cgb-eyebrow', value: a.eyebrow } ),
                el( RichText.Content, { tagName: 'h2', value: a.heading } ),
                el( 'div', { className: 'cgb-features__grid' }, a.items.map( function ( item, index ) { return el( 'article', { className: 'cgb-feature', key: index }, el( RichText.Content, { tagName: 'span', className: 'cgb-feature__number', value: item.number } ), el( RichText.Content, { tagName: 'h3', value: item.title } ), el( RichText.Content, { tagName: 'p', value: item.text } ) ); } ) )
            );
        }
    } );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n );
