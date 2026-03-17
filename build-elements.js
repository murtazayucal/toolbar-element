const fs = require('fs-extra');
const concat = require('concat');

(async function build() {
    const files = [
        './dist/toolbar-element/runtime.js',
        './dist/toolbar-element/polyfills.js',
        './dist/toolbar-element/main.js'
    ];

    await fs.ensureDir('elements');
    await concat(files, 'elements/toolbar-element.js');
    console.log('Build complete! File generated at elements/toolbar-element.js');
})();
