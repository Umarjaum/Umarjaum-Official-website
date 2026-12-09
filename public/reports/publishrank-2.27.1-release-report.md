# PublishRank 2.27.1 release report

PublishRank 2.27.1 is a focused cache fix for WordPress core CSS and JavaScript URLs when “Hide the WordPress version” is enabled. The package changelog says those URLs retain an opaque token that changes with each WordPress core release, allowing caches to refresh without revealing the version. It identifies stale cached toolbar CSS and doubled icons after an update as the issue reproduced on WordPress 7.2. [1]

## Package statements and compatibility

The package lists WordPress 6.3+ and PHP 7.4+ as minimum requirements, and WordPress 7.1 as tested up to. Its WordPress 7.2 note describes the specific toolbar-cache reproduction; it does not establish general tested compatibility through WordPress 7.2. [1]

The supplied archive comparison reports five files changed from 2.27.0, with no paths added or removed. The original supplied ZIP contains 385 files and has SHA-256 `9efd0d19958d52b56154662026eb074c5cdff2131b8903d2fa666ec0661b24ac`. The rebuilt ZIP staged for the website also contains 385 files and has SHA-256 `53e788941413d7dc3b64ce4e1d3821e60dfbf815e89705c13f9e5ad83f2bf0db`. Its path inventory matches the supplied archive. The rebuilt ZIP changes `publishrank/publishrank.php` and `publishrank/readme.txt` to update the product description and release text.

The changelog says a regression test was added, but the install ZIP contains no test files. No WordPress plugin runtime test or compatibility matrix was run as part of this website update. The WordPress 7.2 reproduction remains a package release-note claim, not a test run performed here.

## Checks run for this website update

`unzip -t` passed for the rebuilt ZIP, and its file count and SHA-256 were verified after copying it to the website download asset. The website test suite passed: 4 test files and 9 tests. The production build completed. Its output included a warning that `inlineDynamicImports` is ignored when code splitting is configured. ESLint reported no errors and 7 Fast Refresh warnings in existing component files.

The website checks do not establish plugin compatibility, indexing, traffic or search rankings. Search engines determine what they crawl, index and rank.

## Reference

[1]: /downloads/PublishRank-2.27.1.zip "PublishRank SEO for WordPress 2.27.1 package"
