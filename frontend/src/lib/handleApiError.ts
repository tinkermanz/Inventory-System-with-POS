export function handleApiError(error, defaultMessage = "Something went wrong") {
	if (!error) return defaultMessage;

	// Strapi error
	if (error?.response?.data?.error?.message) {
		return error?.response?.data?.error?.message;
	}
	// Strapi new error format
	if (error?.error?.message) {
		return error.error.message;
	}

	// Axios error
	if (error?.message) {
		return error.message;
	}
}
