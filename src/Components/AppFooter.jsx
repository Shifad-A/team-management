import React from 'react'
import { Box, Container, Typography, Link, Stack, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, SportsSoccer } from "@mui/icons-material";

function AppFooter() {
  return (
    <div>
        <Box sx={{ bgcolor: "darkblue", color: "white", py: 4, mt: 8 }}>
      <Container maxWidth="lg">
        {/* Top section */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "center", md: "flex-start" }}
          spacing={3}
        >
          {/* Brand */}
          <Box textAlign={{ xs: "center", md: "left" }}>
            <Stack direction="row" alignItems="center" justifyContent={{ xs: "center", md: "flex-start" }} spacing={1}>
              <SportsSoccer sx={{ color: "white" }} />
              <Typography variant="h6" sx={{ color: "white", fontWeight: "bold" }}>
                TicTax
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: "gray", mt: 1 }}>
              Manage your teams and matches effortlessly.
            </Typography>
          </Box>

          {/* Links */}
          <Stack direction="row" spacing={4} justifyContent="center">
            <Link href="#" color="inherit" underline="none" sx={{ "&:hover": { color: "white" } }}>
              Home
            </Link>
            <Link href="#" color="inherit" underline="none" sx={{ "&:hover": { color: "white" } }}>
              Features
            </Link>
            <Link href="#" color="inherit" underline="none" sx={{ "&:hover": { color: "white" } }}>
              About
            </Link>
            <Link href="#" color="inherit" underline="none" sx={{ "&:hover": { color: "white" } }}>
              Contact
            </Link>
          </Stack>

          {/* Social Icons */}
          <Stack direction="row" spacing={2} justifyContent="center">
            <IconButton color="inherit" href="#">
              <Facebook />
            </IconButton>
            <IconButton color="inherit" href="#">
              <Twitter />
            </IconButton>
            <IconButton color="inherit" href="#">
              <Instagram />
            </IconButton>
          </Stack>
        </Stack>

        {/* Bottom section */}
        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "gray",
            mt: 4,
            borderTop: "1px solid #374151",
            pt: 2,
          }}
        >
          © {new Date().getFullYear()} TicTax. All rights reserved.
        </Typography>
      </Container>
    </Box>
    </div>
  )
}

export default AppFooter