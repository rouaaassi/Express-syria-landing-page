import { Box, Typography, Paper } from "@mui/material";

export default function UserPersonall() {
  return (
    <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: "#fff" , pt:"3rem" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          px: "2rem",
          py: "1rem",
        }}
      >
       
        <Typography variant="h5" fontWeight="bold">
              <Box
               sx={{
               width: "8rem",
               height: "0.25rem",
               bgcolor: "#0118D8",
               borderRadius: "2px",
  }}
        />
          User Personas
        </Typography>
        <Box sx={{ textAlign: "right" }}>
          <Typography variant="subtitle1" fontWeight="bold">
            Persona 02-employee
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Selma — Service Center Employee
          </Typography>
        </Box>
      </Box>

      {/* Main Section with background */}
      <Box
        sx={{
          position: "relative",
          backgroundImage: "url(/user.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "left center",
          height: "500px",
          borderRadius: "12px",
          overflow: "hidden",
          mx: "2rem",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 2,
          p: 3,
        }}
      >
        {/* Cards Container */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 2,
            width: "50%",
          }}
        >
          {/* Pain Points */}
          <Paper
            elevation={3}
            sx={{ p: 2, borderRadius: "12px", bgcolor: "#fff" }}
          >
            <Typography fontWeight="bold" color="error.main" gutterBottom>
              Pain Points
            </Typography>
            <ul style={{ margin: 0, paddingLeft: "1rem" }}>
              <li>Navigating between multiple systems or unclear interfaces.</li>
              <li>Lack of visibility on real-time shipment status.</li>
              <li>Receiving incomplete or inaccurate user data.</li>
            </ul>
          </Paper>

          {/* Goals */}
          <Paper
            elevation={3}
            sx={{ p: 2, borderRadius: "12px", bgcolor: "#fff" }}
          >
            <Typography fontWeight="bold" color="success.main" gutterBottom>
              Goals
            </Typography>
            <ul style={{ margin: 0, paddingLeft: "1rem" }}>
              <li>Quickly access parcel and customer data.</li>
              <li>Monitor and update shipment statuses accurately.</li>
              <li>Ensure service center info is up-to-date.</li>
              <li>Evaluate service to ensure continuous improvement.</li>
              <li>Review user ratings to improve service.</li>
            </ul>
          </Paper>

          {/* Joy Points */}
          <Paper
            elevation={3}
            sx={{ p: 2, borderRadius: "12px", bgcolor: "#fff" }}
          >
            <Typography fontWeight="bold" color="warning.main" gutterBottom>
              Joy Points
            </Typography>
            <ul style={{ margin: 0, paddingLeft: "1rem" }}>
              <li>Simple and easy-to-use interface design.</li>
              <li>Centralized dashboard for parcel and user management.</li>
              <li>Easy-to-use system that reduces manual work.</li>
              <li>
                Visual feedback and notifications that confirm task completion.
              </li>
            </ul>
          </Paper>

          {/* Motivations */}
          <Paper
            elevation={3}
            sx={{ p: 2, borderRadius: "12px", bgcolor: "#fff" }}
          >
            <Typography fontWeight="bold" color="primary.main" gutterBottom>
              Motivations
            </Typography>
            <ul style={{ margin: 0, paddingLeft: "1rem" }}>
              <li>A smooth and responsive dashboard experience.</li>
              <li>Confidence in handling customer issues efficiently.</li>
              <li>Reducing errors and delays through automation.</li>
            </ul>
          </Paper>
        </Box>
      </Box>

      {/* Footer Text */}
      <Box sx={{ px: "2rem", py: "1.5rem" }}>
        <Typography variant="body2" color="text.secondary">
          A dedicated employee responsible for managing service center operations
          and ensuring the smooth flow of shipments. She values accuracy, speed,
          and clarity in managing customer requests and coordinating with the
          team.
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1, fontWeight: "bold" }}
        >
          However, she often struggles with:
        </Typography>
        <ul style={{ marginTop: "0.5rem", paddingLeft: "1.2rem" }}>
          <li>Manual processing of shipment data</li>
          <li>Limited tracking tools</li>
          <li>
            Lack of a centralized system for managing tasks efficiently
          </li>
        </ul>
      </Box>
    </Box>
  );
}
