# Contributing

The contribution model for all provider repositories and this one is described in the [Contribution Guidelines](https://sap.github.io/crossplane-provider-docs/docs/contribution/contribution-guidelines).

## Code of Conduct

All members of the project community must abide by the [SAP Open Source Code of Conduct](https://github.com/SAP/.github/blob/main/CODE_OF_CONDUCT.md).
Only by respecting each other we can develop a productive, collaborative community.
Instances of abusive, harassing, or otherwise unacceptable behavior may be reported by contacting [a project maintainer](REUSE.toml).

## Engaging in Our Project

We use GitHub to manage reviews of pull requests.

* If you are a new contributor, see: [Steps to Contribute](#steps-to-contribute)

* Before implementing your change, create an issue that describes the problem you would like to solve or the code that should be enhanced. Please note that you are willing to work on that issue.

* The team will review the issue and decide whether it should be implemented as a pull request. In that case, they will assign the issue to you. If the team decides against picking up the issue, the team will post a comment with an explanation.

## Steps to Contribute

Should you wish to work on an issue, please claim it first by commenting on the GitHub issue that you want to work on. This is to prevent duplicated efforts from other contributors on the same issue.

If you have questions about one of the issues, please comment on them, and one of the maintainers will clarify.

Fork `SAP/crossplane-provider-docs` and create a topic branch in your fork. Everyone uses a fork, including maintainers and repository admins. Commit your change, push the branch to your fork and open a pull request against `main` in `SAP/crossplane-provider-docs`.

## Contributing Code or Documentation

You are welcome to contribute code in order to fix a bug or to implement a new feature that is logged as an issue.

The following rule governs code contributions:

* Contributions must be licensed under the [Apache 2.0 License](./LICENSE).
* Due to legal reasons, contributors will be asked to accept a Developer Certificate of Origin (DCO) when they create the first pull request to this project. This happens in an automated fashion during the submission process. SAP uses [the standard DCO text of the Linux Foundation](https://developercertificate.org/).
* Contributions must follow our [guidelines on AI-generated code](https://github.com/SAP/.github/blob/main/CONTRIBUTING_USING_GENAI.md) in case you are using such tools.

## Roles

- Contributors are anyone who contributes. They open pull requests from their forks.
- Maintainers are contributors with write access. They review and merge pull requests.
- Repository admins are maintainers who also own the CI and build files listed in [CODEOWNERS](.github/CODEOWNERS).

## Pull request checks and reviews

A maintainer can merge once the branch is up to date, `Test build` passes and the required PR reviews are in. The latest reviewable push needs approval from someone other than the person who pushed it. Changes to files listed in [CODEOWNERS](.github/CODEOWNERS) also need review from a repository admin.

Provider docs are pulled in as submodules. Change them in the provider repository. A daily workflow opens `chore/update-*` pull requests here that bump the submodules, and they go through the same reviews and checks.

## Issues and Planning

* We use GitHub issues to track bugs and enhancement requests.

* Please provide as much context as possible when you open an issue. The information you provide must be comprehensive enough to reproduce that issue for the assignee.
