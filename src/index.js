const _ = require('lodash');
const parse = require('minimist');

function readOptions(argv) {
  return _.pick(parse(argv), ['name', 'count']);
}

module.exports = { readOptions };
