import {Box, CircularProgress, Typography} from "@mui/material";

const LoadingPage = () => {
    return (
        <Box
            sx={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 2,
                backgroundColor: "var(--color-custom-blue)"
            }}
        >
            <CircularProgress
                size={60}
                sx={{
                    color: "var(--color-custom-light-blue)"
                }}
            />

            <Typography
                variant="h5"
                align="center"
                sx={{
                    color: "var(--color-white)"
                }}
            >
                Loading
            </Typography>
        </Box>
    );
};

export default LoadingPage;
