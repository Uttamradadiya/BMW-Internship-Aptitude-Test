import { useEffect, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import {
  Button,
  TextField,
  MenuItem,
  Grid,
  Container,
  Typography,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import axios from "axios";

export default function GenericDataGrid() {
  const [rowData, setRowData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterColumn, setFilterColumn] = useState("Brand");
  const [filterOperator, setFilterOperator] = useState("equals");
  const [filterValue, setFilterValue] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/data");
    setRowData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSearch = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/data/search/${searchTerm}`
    );
    setRowData(res.data);
  };

  const handleFilter = async () => {
    const res = await axios.post("http://localhost:5000/api/data/filter", {
      column: filterColumn,
      operator: filterOperator,
      value: filterValue,
    });
    setRowData(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/data/${id}`);
    fetchData();
  };

  const columnDefs = rowData.length
    ? Object.keys(rowData[0]).map((key) => ({
        headerName: key,
        field: key,
        sortable: true,
        filter: true,
        resizable: true,
      }))
    : [];

  if (!columnDefs.find((col) => col.field === "actions")) {
    columnDefs.push({
      headerName: "Actions",
      field: "actions",
      cellRenderer: (params) => {
        return (
          <div>
            <Button
              size="small"
              variant="outlined"
              onClick={() => navigate(`/view/${params.data.id}`)}
            >
              View
            </Button>
            <Button
              size="small"
              color="error"
              variant="outlined"
              onClick={() => handleDelete(params.data.id)}
              style={{ marginLeft: "8px" }}
            >
              Delete
            </Button>
          </div>
        );
      },
    });
  }

  const operatorOptions = [
    "equals",
    "contains",
    "starts with",
    "ends with",
    "is empty",
    ">",
    "<",
    ">=",
    "<=",
  ];

  return (
    <Container>
      <Typography variant="h4" gutterBottom mt={2}>
        BMW Electric Car DataGrid
      </Typography>
      <Paper elevation={3} style={{ padding: 16, marginBottom: 16 }}>
        <Grid container spacing={2}>
          <Grid item>
            <TextField
              label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button onClick={handleSearch}>Search</Button>
          </Grid>
          <Grid item>
            <TextField
              label="Filter Column"
              value={filterColumn}
              onChange={(e) => setFilterColumn(e.target.value)}
              select
            >
              {rowData.length > 0 &&
                Object.keys(rowData[0]).map((key) => (
                  <MenuItem key={key} value={key}>
                    {key}
                  </MenuItem>
                ))}
            </TextField>
          </Grid>
          <Grid item>
            <TextField
              label="Operator"
              value={filterOperator}
              onChange={(e) => setFilterOperator(e.target.value)}
              select
            >
              {operatorOptions.map((op) => (
                <MenuItem key={op} value={op}>
                  {op}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item>
            <TextField
              label="Value"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
            />
            <Button onClick={handleFilter}>Filter</Button>
          </Grid>
        </Grid>
      </Paper>
      <div className="ag-theme-alpine" style={{ height: 600 }}>
        <AgGridReact
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={25}
          domLayout="autoHeight"
        />
      </div>
    </Container>
  );
}