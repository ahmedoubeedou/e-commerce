import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import { login, getUserInformation } from "../../services/productApi";
import { UserContext } from "../../context/userInformation";
import "./auth.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloseIcon from "@mui/icons-material/Close";
import SnackbarContent from "@mui/material/SnackbarContent";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
export default function LoginRegester() {
  const { userInformation, updateUserInformation } = useContext(UserContext);
  const [openMessageErurre, setOpenMessageErurre] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "john@mail.com",
    password: "changeme",
  });
  const verfieDonner = async (e) => {
    e.preventDefault();
    try {
      let response = await login(form);
      let data = await getUserInformation(response.access_token);
      // console.log(response)
      updateUserInformation({
        token: response.access_token,
        user: data,
      });

      navigate("/");
    } catch (erurr) {
      console.error(erurr);
      setOpenMessageErurre(true);
      setTimeout(() => {
        setOpenMessageErurre(false);
      }, 3000);
    }
  };
  const action = <CloseIcon sx={{ fontSize: 20, color: "red" }} />;
  return (
    <Container
      maxWidth="sm"
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="flex flex-col gap-3 p-3 rounded-xl bg-[#f5f5f5] min-h-[450px] w-[460px] items-center justify-center">
        <div className={`sm:w-[98%] ${openMessageErurre ? "" : "hidden"}`}>
          <SnackbarContent
            message="Invalid email or password"
            sx={{ color: "red" }}
            action={action}
          />
        </div>
        <h2 className="text-2xl font-bold text-center mb-4">LOGIN</h2>
        <form
          onSubmit={verfieDonner}
          className="flex flex-col gap-3 p-3 w-full rounded-xl items-center justify-center"
        >
          {/* email */}
          <TextField
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
            }}
            id="outlined-password-input"
            label="Email"
            type="email"
            name="email"
            sx={{ width: "90%", borderRadius: "10px", marginBottom: "6px" }}
            autoComplete="current-password"
          />
          {/* password */}
          <TextField
            value={form.password}
            onChange={(e) => {
              setForm({ ...form, password: e.target.value });
            }}
            id="outlined-password-input"
            label="Password"
            type="password"
            name="password"
            sx={{ width: "90%", borderRadius: "10px", marginBottom: "6px" }}
            autoComplete="current-password"
          />

          <Button variant="contained" endIcon={<SendIcon />} type="submit">
            Send
          </Button>
        </form>
      </div>
    </Container>
  );
}
