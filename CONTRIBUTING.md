# Contribute to Super Productivity Custom

Use [this repository’s issues](https://github.com/zombi-dev/super-productivity-custom/issues/new/choose) for the custom packages, parallel timers and extended MCP tools. If you can reproduce the same problem in an unmodified release, link the [upstream issue](https://github.com/super-productivity/super-productivity/issues) so both projects can follow the fix.

Include the version, platform, expected result and shortest steps you can reproduce with sample tasks. Remove personal details from screenshots and logs. Keep backups, sync credentials and assistant keys private. See the [security policy](SECURITY.md) for vulnerability reports.

## Run a development build

Follow the [web setup](README.md#build-and-contribute) with Node.js 22. For desktop development, leave the frontend running and run `npm start` in a second terminal. Linux needs Rust for the Wayland idle helper.

Use a separate test account or profile with sample data. Close any desktop app using the same profile before starting another build. See the [technical reference](CUSTOM-REFERENCE.md#build-from-source) for packaging, desktop MCP checks and two-client sync tests.

## Send a change

1. Branch from `master`. Keep the change focused and include a test that demonstrates the behavior.
2. For synced state, read the [contributor sync model](docs/sync-and-op-log/contributor-sync-model.md) first. Check replay and compatibility with the original client.
3. Run `npm run quiet -- checkFile <files>` for changed TypeScript and SCSS files. Run `npm run quiet -- test:affected` for Angular changes, `npm run quiet -- test:electron` for desktop changes and the [package checks](packages/README.md#validation) for any package you edit.
4. Update the [user guide](CUSTOM.md) or [technical reference](CUSTOM-REFERENCE.md) when behavior changes. Follow the [commit format](.github/CONTRIBUTING.md#commit-message-format).
5. In your pull request, describe what changed, which platforms you tested and any checks you couldn’t run. Credit the original author and link the source when adapting an upstream contribution.

For shared features, translations and community discussions, see [contributing to Super Productivity](https://github.com/super-productivity/super-productivity/blob/master/CONTRIBUTING.md).
