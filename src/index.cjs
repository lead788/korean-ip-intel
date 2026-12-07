'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getIpIntel: { path: "/rest/ip_intel", method: "POST" },
};

/** IP 평판 통합 조회 */
function getIpIntel(input, options) {
	return request(OPS.getIpIntel, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getIpIntel: bind(getIpIntel),
	};
}

module.exports = getIpIntel;
module.exports.default = getIpIntel;
Object.assign(module.exports, { getIpIntel, createClient, ApickError });
