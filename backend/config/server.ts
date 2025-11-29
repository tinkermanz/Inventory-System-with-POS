export default ({ env }) => ({
	host: env("HOST", "0.0.0.0"),
	port: env.int("PORT", 1337),
	proxy: true,
	url: "https://inventory-system-with-pos.onrender.com",
	app: {
		keys: env.array("APP_KEYS"),
	},
});
