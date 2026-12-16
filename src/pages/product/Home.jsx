import { useEffect, useReducer, useState, useContext } from "react";
import Cards from "../../components/Cards";
import { reducer } from "../../hooks/Reducer";
import { getAllProduct } from "../../services/productApi";
import { UserContext } from "../../context/userInformation";
import "./product.css";
import Header from "../../components/Header";
import SideBarr from "../../components/SideBarr";
//  =============== ===================
import ErrorConnexion from "../../components/ErrorConnexion";
import Loading from "../../components/Loading";
import EmptyProducts from "../../components/EmptyProducts";

// =============== ====================
import { Link } from "react-router-dom";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
function Home() {
  const [width, setWidth] = useState(window.innerWidth);
  const [loading, setLoading] = useState(true);
  const [eror, setEror] = useState(false);
  const [srcPrincipal, setSrcPrincipal] = useState("");
  const [refrech, setRefrech] = useState(false);
  const [singalProduct, setSingalProduct] = useState({
    images: [],
    title: "",
    description: "",
    id: 1,
  });
  // const { userInformation, updateUserInformation } = useContext(UserContext);
  const [product, dispatch] = useReducer(reducer, []);
  const [filtterProduct, setFiltterProduct] = useState([]);
  useEffect(() => {
    let ignore = false;
    async function getAll() {
      setLoading(true);
      setEror(false);
      try {
        const response = await getAllProduct();
        if (!ignore) {
          dispatch({ type: "getAll", payload: { response: response } });
          setFiltterProduct(response);
        }
      } catch (err) {
        if (!ignore) {
          console.error(err);
          setEror(true);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    getAll();
    return () => {
      ignore = true;
    };
  }, [refrech]);
  useEffect(() => {
    function changelargeur() {
      setWidth(window.innerWidth);
    }
    window.addEventListener("resize", changelargeur);
    return () => {
      return window.removeEventListener("resize", changelargeur);
    };
  }, []);

  const onRetry = () => {
    setRefrech((c) => !c);
  };

  const modifieState = (src, product) => {
    setSrcPrincipal(src);
    setSingalProduct(product);
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const Allproduct = filtterProduct.map((el) => {
    return <Cards key={el.id} products={el} modifieState={modifieState} />;
  });
  const avatarsList = singalProduct.images.map((el) => {
    return (
      <div className="style-avatar" key={el}>
        <Avatar
          alt="Cindy Baker"
          src={el}
          className="m-3!"
          onClick={(e) => {
            setSrcPrincipal(e.target.src);
          }}
        />
      </div>
    );
  });
  const recherche = (e) => {
    let productFiltter = product.filter((p) => {
      return p.title.includes(e);
    });
    console.log(productFiltter);
    if (e.length > 0) setFiltterProduct(productFiltter);
    else setFiltterProduct(product);
  };

  if (loading) return <Loading />;
  if (eror) return <ErrorConnexion onRetry={onRetry} />;
  if (product.length === 0) return <EmptyProducts />;
  return (
    <div className="container w-full bg-red">
      <Header recherche={recherche} />

      {filtterProduct.length === 0 && <EmptyProducts />}

      {filtterProduct.length > 0 && (
        <div className="flex w-full p-2 bg-[#eeeeee] mt-20">
          <div className="side-bar"></div>
          <SideBarr width={width} />
          <main className="main mt-10">
            <div className="bw-full flex-col items-center justify-center  h-70 presentation-photo">
              <div className="flex items-center justify-around w-full  ">
                <div className="w-56">
                  <div className="contenu">
                    <h2 className="mt-1 font-bold px-2 sm:p-0 text-[10px]" >
                      {singalProduct.title
                        ? singalProduct.title
                        : product[0].title}
                    </h2>
                    <p className="text-[10px] px-3   ">
                      {singalProduct.description
                        ? singalProduct.description
                        : product[0].description}
                    </p>
                  </div >
                  <Link to={`/singlproduct/${singalProduct.id}`}>
                    <div className="w-30 bg-[#123] flex items-center  justify-center rounded-xl px-2 m-2 mt-4">
                      <button className="text-white text-[12px] px-0.4 py-0.5" >
                        {" "}
                        Produit Details <ArrowForwardIcon />{" "}
                      </button>
                    </div>
                  </Link>
                </div>
                <img
                  src={srcPrincipal ? srcPrincipal : product[0].thumbnail}
                  className="bg-cover "
                />
              </div>
              <Stack
                direction="row"
                spacing={6}
                sx={{ backgroundColor: "#ECF2EC", cursor: "pointer" }}
                className="flex items-center justify-center "
              >
                {avatarsList}
              </Stack>
            </div>
            {Allproduct}
          </main>
        </div>
      )}
    </div>
  );
}
export default Home;
