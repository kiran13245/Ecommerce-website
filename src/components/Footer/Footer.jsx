import { Container, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Smooth scrolling behavior
    });
  };
  return (
    <footer className="hidden md:block bg-black text-white py-8 mt-24 bottom-0 w-full">
      <Container>
        <Grid
          container
          direction="row"
          spacing={5}
          className="md:min-h-96 justify-center items-stretch md:justify-between"
        >
          <Grid
            item
            sm={6}
            md={2.5}
            className="justify-center items-stretch md:justify-between md:leading-5"
          >
            <Typography className="font-bold" variant="h6" gutterBottom>
              Exclusive
            </Typography>
            <Typography className="font-medium" gutterBottom>
              {"Subscribe"}
            </Typography>
            <Typography variant="body2">{"Exclusive offer for subscribers"}</Typography>
          </Grid>

          {/* Support */}
          <Grid
            item
            xs={8}
            sm={6}
            md={2.5}
            className="justify-center items-stretch md:justify-between md:leading-10"
          >
            <Typography variant="h6" gutterBottom>
              {"Support"}
            </Typography>
            <Typography gutterBottom>{"1234 Street Name, City, Country"}</Typography>
            <Typography variant="body2">Kiran</Typography>
            <Typography variant="body2">kiran249902@gmail.com</Typography>
            <Typography variant="body2">7871330205</Typography>
          </Grid>

          {/* Account */}
          <Grid
            item
            xs={8}
            sm={6}
            md={2}
            className="justify-center items-stretch md:justify-between md:leading-10"
          >
            <Typography variant="h6" gutterBottom>
              {"Account"}
            </Typography>
            <ul className="list-none p-0">
              <li>
                <Link
                  onClick={scrollToTop}
                  to="/account"
                  sx={{ color: "white" }}
                >
                  {"My Account"}
                </Link>
              </li>
              <li>
                <Link
                  onClick={scrollToTop}
                  to="/signup"
                  sx={{ color: "white" }}
                >
                  {"Sign In"}
                </Link>
              </li>
              <li>
                <Link onClick={scrollToTop} to="/cart" sx={{ color: "white" }}>
                  {"Cart"}
                </Link>
              </li>
              <li>
                <Link
                  onClick={scrollToTop}
                  to="/wishlist"
                  sx={{ color: "white" }}
                >
                  {"Wishlist"}
                </Link>
              </li>
              <li>
                <Link
                  onClick={scrollToTop}
                  to="/category"
                  sx={{ color: "white" }}
                >
                  {"Shop"}
                </Link>
              </li>
            </ul>
          </Grid>

          {/* Quick Link */}
          <Grid
            item
            xs={8}
            sm={6}
            md={2}
            className="justify-center items-stretch md:justify-between md:leading-10"
          >
            <Typography variant="h6" gutterBottom>
              {"Quick Links"}
            </Typography>
            <ul className="list-none p-0">
              <li>
                <Link to="/allProducts" sx={{ color: "white" }}>
                  {"All Products"}
                </Link>
              </li>
              <li>
                <Link to="/category" sx={{ color: "white" }}>
                  {"Shop by Category"}
                </Link>
              </li>

              <li>
                <Link onClick={scrollToTop} to="about" sx={{ color: "white" }}>
                  {"Usage Policy"}
                </Link>
              </li>
              <li>
                <Link onClick={scrollToTop} to="about" sx={{ color: "white" }}>
                  {"FAQ"}
                </Link>
              </li>
              <li>
                <Link
                  onClick={scrollToTop}
                  to="/contact"
                  sx={{ color: "white" }}
                >
                  {"Contact Us"}
                </Link>
              </li>
            </ul>
          </Grid>

          {/* Download App */}

        </Grid>
      </Container>
      {/* Copyright removed */}
    </footer>
  );
};

export default Footer;


