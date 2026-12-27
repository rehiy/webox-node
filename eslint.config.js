module.exports = [{
    files: ['src/**/*.js'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'commonjs' },
    rules: {
        'no-unreachable': 'error',
        'no-dupe-keys': 'error',
        'no-duplicate-case': 'error',
        'no-unsafe-finally': 'error'
    }
}];
