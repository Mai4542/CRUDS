import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "./features/themeSlice";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Button, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useState } from "react";
import {
  addProducts,
  deleteProducts,
  clearProducts,
  toggleCompleted,
} from "./features/productsSlice";

function App() {
  const mode = useSelector((state) => state.theme.mode);
  const products = useSelector((state) => state.products.allProducts);
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [taxes, setTaxes] = useState("");
  const [ads, setAds] = useState("");
  const [discount, setDiscount] = useState("");
  const [count, setCount] = useState("");
  const [category, setCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchBy, setSearchBy] = useState("title");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const total = () => {
    const p = parseFloat(price) || 0;
    const t = parseFloat(taxes) || 0;
    const a = parseFloat(ads) || 0;
    const d = parseFloat(discount) || 0;
    return p + t + a - d;
  };
  const filteredProducts = products.filter((product) =>
    (product[searchBy] || "").toLowerCase().includes(searchTerm.toLowerCase()),
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: mode,
          primary: {
            main: mode === "light" ? "#1976d2" : "#90caf9",
          },
          background: {
            default: mode === "light" ? "#f5f5f5" : "black",
            paper: mode === "light" ? "#ffffff" : "#1e1e1e",
          },
          text: {
            primary: mode === "light" ? "#000000" : "#ffffff",
          },
        },
      }),
    [mode],
  );
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <div className="m-5 ">
        <Button
          variant="contained"
          onClick={() => dispatch(toggleTheme())}
          sx={{
            backgroundColor: "white",
            color: "black",
            position: "fixed",
            top: 10,
            left: 10,
            zIndex: 1000,
          }}
        >
          {mode === "light" ? "Change Mode : ☀️ " : "Change Mode : 🌙"}
        </Button>
        <Container>
          <Typography
            variant="h3"
            align="center"
            sx={{ fontWeight: "bold" }}
            gutterBottom
          >
            CRUDS
          </Typography>
          <Typography
            variant="h5"
            align="center"
            sx={{ fontWeight: "semibold" }}
            gutterBottom
          >
            Product Management System
          </Typography>
          <div>
            <Typography
              variant="h4"
              align="center"
              sx={{ fontWeight: "bold", marginTop: "90px" }}
              gutterBottom
            >
              Create
            </Typography>
            <Box sx={{ flexGrow: 1 }}>
              <Grid container spacing={2}>
                <Grid size={12}>
                  <input
                    type="text"
                    placeholder="Title*"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={2}>
                  <input
                    type="text"
                    placeholder="Price*"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={2}>
                  <input
                    type="text"
                    placeholder="Taxes*"
                    value={taxes}
                    onChange={(e) => setTaxes(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={2}>
                  <input
                    type="text"
                    placeholder="Ads*"
                    value={ads}
                    onChange={(e) => setAds(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={3}>
                  <input
                    type="text"
                    placeholder="Discount*"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={3}>
                  <Box className="w-full p-2 bg-red-500 rounded-md -2  focus:outline-none focus:ring-2 flex items-center">
                    Total : {total()}
                  </Box>
                </Grid>
                <Grid size={6}>
                  <input
                    type="text"
                    placeholder="Count*"
                    value={count}
                    onChange={(e) => setCount(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={6}>
                  <input
                    type="text"
                    placeholder="Category*"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 bg-mist-800 rounded-md -2   focus:outline-none focus:ring-2 "
                  />
                </Grid>
                <Grid size={12}>
                  <Button
                    variant="contained"
                    className="w-full p-2"
                    disabled={
                      !title ||
                      !price ||
                      !taxes ||
                      !ads ||
                      !discount ||
                      !count ||
                      !category
                    }
                    onClick={() => {
                      if (isEdit) {
                        dispatch(deleteProducts(editId));
                        dispatch(
                          addProducts({
                            id: editId,
                            title,
                            price,
                            taxes,
                            ads,
                            discount,
                            category,
                            total: total(),
                          }),
                        );
                        setIsEdit(false);
                        setEditId(null);
                      } else {
                        let n = parseInt(count) || 1;
                        for (let i = 0; i < n; i++) {
                          dispatch(
                            addProducts({
                              id: Date.now() + i,
                              title,
                              price,
                              taxes,
                              ads,
                              discount,
                              category,
                              total: total(),
                              completed: false,
                            }),
                          );
                        }
                      }

                      setTitle("");
                      setPrice("");
                      setTaxes("");
                      setAds("");
                      setDiscount("");
                      setCount("");
                      setCategory("");
                    }}
                  >
                    {isEdit ? "Save" : "Create"}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </div>
          <div>
            <Typography
              variant="h4"
              align="center"
              sx={{ fontWeight: "bold", marginTop: "90px" }}
              gutterBottom
            >
              Search
            </Typography>
            <Box sx={{ flexGrow: 1 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6, md: 2 }}>
                  <Typography variant="h5" align="center" sx={{ mt: 1 }}>
                    Search By :
                  </Typography>
                </Grid>

                <Grid size={{ xs: 6, md: 3 }}>
                  <FormControl fullWidth>
                    <InputLabel id="search-select-label">Search By</InputLabel>
                    <Select
                      labelId="search-select-label"
                      id="search-select"
                      value={searchBy}
                      onChange={(e) => setSearchBy(e.target.value)}
                    >
                      <MenuItem value="title">Title</MenuItem>
                      <MenuItem value="category">Category</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                  <input
                    type="text"
                    placeholder={`Search By ${searchBy}`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      backgroundColor:
                        theme.palette.mode === "dark" ? "#1e1e1e" : "#ffffff",
                      color: theme.palette.mode === "dark" ? "#fff" : "#000",
                    }}
                    className="w-full p-2 rounded-md"
                  />
                </Grid>
              </Grid>
            </Box>
          </div>

          <div>
            <Typography
              variant="h4"
              align="center"
              sx={{ fontWeight: "bold", marginTop: "90px" }}
              gutterBottom
            >
              Products
            </Typography>

            <Box sx={{ overflowX: "auto", width: "100%" }}>
              <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
                <Table sx={{ minWidth: 800 }} aria-label="products table">
                  <TableHead>
                    <TableRow>
                      <TableCell>ID</TableCell>
                      <TableCell>Title</TableCell>
                      <TableCell>Price</TableCell>
                      <TableCell>Taxes</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell>Total</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Update</TableCell>
                      <TableCell>Delete</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>{product.id}</TableCell>
                        <TableCell>{product.title}</TableCell>
                        <TableCell>{product.price}</TableCell>
                        <TableCell>{product.taxes}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>{product.total}</TableCell>
                        <TableCell>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() =>
                              dispatch(toggleCompleted(product.id))
                            }
                            sx={{
                              bgcolor: product.completed ? "gray" : "green",
                              "&:hover": {
                                bgcolor: product.completed
                                  ? "darkgray"
                                  : "darkgreen",
                              },
                              textDecoration: product.completed
                                ? "line-through"
                                : "none",
                            }}
                          >
                            {product.completed ? "Completed" : "Mark"}
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            disabled={
                              !title ||
                              !price ||
                              !taxes ||
                              !ads ||
                              !discount ||
                              !count ||
                              !category
                            }
                            onClick={() => {
                              setIsEdit(true);
                              setEditId(product.id);
                              setTitle(product.title);
                              setPrice(product.price);
                              setTaxes(product.taxes);
                              setAds(product.ads);
                              setDiscount(product.discount);
                              setCount(product.count);
                              setCategory(product.category);
                            }}
                          >
                            Update
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onClick={() => dispatch(deleteProducts(product.id))}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>

            <button
              className="w-full bg-red-500 text-white px-4 py-2 rounded-md mt-4 hover:bg-red-400 cursor-pointer"
              onClick={() => dispatch(clearProducts())}
            >
              Remove All Products ({products.length})
            </button>
          </div>
        </Container>
      </div>
      <footer>
        <Typography variant="h6" align="center" sx={{ mt: 10 }}>
          Copyright © 2026 Developed By{" "}
          <span className="text-pink-200">Mai Mohamed</span>
        </Typography>
        <Typography variant="h6" align="center" sx={{ mt: 2 }}>
          All Rights Reserved
        </Typography>
      </footer>
    </ThemeProvider>
  );
}

export default App;
