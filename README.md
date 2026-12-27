# openFPGA Library
openFPGA Library is the premier destination for keeping track of cores built with [openFPGA](https://www.analogue.co/developer).

[![Support me on Ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/joshcampbell191)

## Adding a new core
To submit a new core to the openFPGA library, simply complete the [New Core template](https://github.com/openfpga-library/analogue-pocket/issues/new?template=new-core.yml).

## Installation
You will need to install [Ruby](https://www.ruby-lang.org/en/documentation/installation/), then run the following command in the root of the project:

```bash
$ bundle install
```

## Running the app
In the project root, run the following command:

```bash
$ bundle exec jekyll serve
```

Then navigate to `http://localhost:4000/`

## Cores API
openFPGA Library provides a read-only API for developers. More information can be found in the [documentation](https://openfpga-library.github.io/analogue-pocket/api/swagger/).

## Inventory data
Core summaries in `_data/cores` reference shared repository metadata in `_data/repositories/<owner>/<repository>.yml` by `repository_key`, including their funding links. Release histories remain in `_data/releases`.

## Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License
[MIT](https://choosealicense.com/licenses/mit/)
