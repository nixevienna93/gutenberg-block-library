# Custom Gutenberg Blocks

A collection of polished, responsive, and easy-to-edit custom blocks for the native WordPress block editor.

The plugin uses the WordPress Block API and `block.json` metadata. It does not require a page builder, JavaScript framework, or third-party block plugin.

## Included Blocks

### CTA Banner

A conversion-focused call-to-action section with:

- Editable eyebrow text
- Large heading
- Supporting description
- Button text and destination URL
- Navy, indigo, and sand color themes
- Wide and full-width alignment support

### Testimonial

A flexible customer testimonial block with:

- Editable quotation
- Customer name
- Role and company
- One-to-five-star rating
- Light, dark, and accent styles
- Semantic quotation markup

### Stats Grid

A responsive statistics section for displaying important metrics.

Features include:

- Editable section heading
- Repeatable statistics
- Editable values and labels
- Up to six statistics
- Add and remove controls
- Responsive single-column mobile layout

### Notice

An accessible notice block for highlighting important information.

Available notice types:

- Information
- Success
- Warning
- Error

The block also includes:

- Editable title and message
- Appropriate visual styling for each notice type
- Optional dismiss-control appearance
- Status and alert roles where appropriate

### Feature Grid

A responsive grid for displaying services, benefits, or product features.

Features include:

- Editable eyebrow text
- Editable section heading
- Repeatable feature cards
- Feature numbers
- Titles and descriptions
- Add and remove controls
- Up to six features
- Responsive mobile layout

## Requirements

- WordPress 6.3 or newer
- PHP 7.4 or newer
- Gutenberg block editor enabled

## Installation

1. Open the WordPress administration dashboard.
2. Go to **Plugins → Add New**.
3. Select **Upload Plugin**.
4. Choose `custom-gutenberg-blocks.zip`.
5. Select **Install Now**.
6. Activate the plugin.

## Using the Blocks

1. Create or edit a WordPress post or page.
2. Open the block inserter.
3. Find the **Custom Blocks** category.
4. Select the block you want to add.
5. Edit its content directly in the block editor.
6. Use the block settings sidebar to configure available styles and options.

## Block Category

All included blocks are organized under:

```text
Custom Blocks
```

You can also find individual blocks by searching for terms such as:

```text
CTA
banner
testimonial
review
statistics
metrics
notice
alert
features
services
```

## Plugin Structure

```text
custom-gutenberg-blocks/
├── assets/
│   ├── blocks.css
│   ├── blocks.js
│   └── editor.css
├── blocks/
│   ├── cta-banner/
│   │   └── block.json
│   ├── feature-grid/
│   │   └── block.json
│   ├── notice/
│   │   └── block.json
│   ├── stats-grid/
│   │   └── block.json
│   └── testimonial/
│       └── block.json
├── custom-gutenberg-blocks.php
└── README.md
```

## Block Architecture

Each block is registered on the server using its own `block.json` metadata file.

The shared editor script uses WordPress-provided packages, including:

- `wp-blocks`
- `wp-element`
- `wp-block-editor`
- `wp-components`
- `wp-i18n`

Frontend and editor styles are shared across the block collection.

No separate Node.js build process is required.

## Customization

Block styles can be customized in:

```text
assets/blocks.css
```

Editor-specific adjustments are located in:

```text
assets/editor.css
```

When changing saved block markup, consider backward compatibility. Existing block content is stored inside WordPress posts, and incompatible markup changes may cause block-validation warnings.

## Accessibility

The blocks include:

- Semantic headings and content structures
- Proper testimonial quotation markup
- Status and alert roles for notices
- Accessible star-rating labels
- Responsive layouts
- Readable color contrast
- Content that remains available without frontend JavaScript

The optional notice dismiss control is visual only in this starter. Add frontend behavior before presenting it as an interactive button.

## Performance

The plugin uses:

- Native WordPress block APIs
- Server-side block registration
- Shared lightweight assets
- No third-party frontend libraries
- No external page-builder dependency
- No JavaScript framework bundle
- Responsive CSS without runtime styling

## Internationalization

The plugin uses the following text domain:

```text
custom-gutenberg-blocks
```

Block metadata and interface strings are prepared for WordPress translation workflows.

## Development Notes

When adding another block:

1. Create a folder inside `blocks`.
2. Add a valid `block.json` file.
3. Register the block in `assets/blocks.js`.
4. Add the folder name to the registration list in `custom-gutenberg-blocks.php`.
5. Add frontend and editor styles when required.
6. Test block insertion, editing, saving, reopening, and frontend rendering.

Use a unique and permanent block name. Changing a block name later can break existing saved content.

## License

Custom Gutenberg Blocks is licensed under the GNU General Public License version 2 or later.
