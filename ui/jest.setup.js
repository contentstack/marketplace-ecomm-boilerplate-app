// eslint-disable-next-line import/no-extraneous-dependencies
require("jest-fetch-mock").enableMocks();

// react-router 7 needs TextEncoder and TextDecoder, which the jsdom used by Jest lacks; browsers have them
const { TextEncoder, TextDecoder } = require("util");

Object.assign(global, { TextEncoder, TextDecoder });
