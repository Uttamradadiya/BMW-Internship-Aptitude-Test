import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button, Typography, Grid, Paper, Container } from "@mui/material";
import axios from "axios";

export default function ViewPage() {
  const { id } = useParams();
  const [data, setData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/data/${id}`).then((res) => {
      setData(res.data);
    });
  }, [id]);

  return (
    <Container maxWidth="md" style={{ marginTop: "2rem" }}>
      <Typography variant="h4" gutterBottom>
        Detail View
      </Typography>
      <Paper elevation={3} style={{ padding: "1.5rem" }}>
        <Grid container spacing={2}>
          {Object.entries(data).map(([key, value]) => (
            <Grid item xs={6} key={key}>
              <Typography variant="subtitle2" color="textSecondary">
                {key}
              </Typography>
              <Typography variant="body1">{value}</Typography>
            </Grid>
          ))}
        </Grid>
      </Paper>
      <Button variant="contained" color="primary" onClick={() => navigate("/")} style={{ marginTop: "1rem" }}>
        Back
      </Button>
    </Container>
  );
}