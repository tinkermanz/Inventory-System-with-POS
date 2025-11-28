module.exports = {
	routes: [
		{
			method: "GET",
			path: "/sales/summary/:period",
			handler: "sale-summary.getSummary",
			config: {
				policies: [],
				middlewares: [],
			},
		},
	],
};
