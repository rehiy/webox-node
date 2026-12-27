const { rmSync, copyFileSync } = require('node:fs');

const commonjs = require('@rollup/plugin-commonjs');
const json = require('@rollup/plugin-json');
const resolve = require('@rollup/plugin-node-resolve');
const replace = require('@rollup/plugin-replace');
const run = require('@rollup/plugin-run');
const terser = require('@rollup/plugin-terser');

//////////////////////////////////////////////////////////////////////

const dev = process.env.ROLLUP_WATCH === 'true';

rmSync('dist', { recursive: true, force: true });

module.exports = {
    input: ['src/main.js', 'src/cli.js'],
    output: {
        dir: 'dist',
        format: 'cjs',
        sourcemap: true,
        exports: 'auto'
    },
    external: [
    ],
    plugins: [
        {
            name: 'copy-readme',
            writeBundle() {
                copyFileSync('README.md', 'dist/README.md');
            }
        },
        resolve({
            browser: false
        }),
        commonjs({
            ignoreDynamicRequires: true
        }),
        json(),
        replace({
            preventAssignment: true,
            // 'require.main': 'null'
        }),
        dev ? run() : terser(),
    ]
};
