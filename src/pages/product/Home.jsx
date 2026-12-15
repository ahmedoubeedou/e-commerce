import { useEffect, useReducer, useState, useContext } from "react";
import Cards from "../../components/Cards";
import { reducer } from "../../hooks/Reducer";
import { getAllProduct } from "../../services/productApi";
import { UserContext } from "../../context/userInformation";
import "./product.css";
import Header from "../../components/Header";
import SideBarr from "../../components/SideBarr";
import Gallery from "./Gallery";
import { Link } from "react-router-dom";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
function Home() {
  const [width, setWidth] = useState(window.innerWidth);
  const [loading, setLoading] = useState(true);
  const [eror, setEror] = useState(false);
  const [srcPrincipal , setSrcPrincipal] = useState("")
  const [singalProduct , setSingalProduct] = useState({images : [] , title : "" , description:"" , id:1})
  const { userInformation, updateUserInformation } = useContext(UserContext);
  const [product, dispatch] = useReducer(reducer, []);
  useEffect(() => {
    let ignore = false;
    async function getAll() {
      setLoading(true);
      setEror(false);
      try {
        const response = await getAllProduct();
        if (!ignore) {
          dispatch({ type: "getAll", payload: { response: response } });
        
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
  }, []);
  // console.log(userInformation)
  useEffect(() => {
    function changelargeur() {
      setWidth(window.innerWidth);
    }
    window.addEventListener("resize", changelargeur);
    return () => {
      return window.removeEventListener("resize", changelargeur);
    };
  }, []);
  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-center">Chargement...</p>
      </div>
    );

  if (eror)
    return (
      <div>
        <p className="text-center">Erreur de connexion</p>
      </div>
    );
  if (product.lenght === 0)
    return (
      <div>
        <p className="text-center">Pas de produits</p>
      </div>
    );
 const modifieState = (src , product) =>{
  setSrcPrincipal(src)
  setSingalProduct(product)
   window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
 } 

  const  Allproduct = product.map((el) => {
    return (
        <Cards key={el.id} products={el}  modifieState={modifieState}/>
    );
  });
const avatarsList = singalProduct.images.map((el) =>{
  return(
     <div className="style-avatar" key={el}>
                <Avatar
                  alt="Cindy Baker"
                  src={el}
                  className="m-3!"
                  onClick={(e)=>{setSrcPrincipal(e.target.src)}}
                />
              </div>
  )}
)
  return (
    <div className="container w-full bg-red">
      <Header />

      <div className="flex w-full p-2 bg-[#eeeeee] mt-20">
        <div className="side-bar"></div>
        <SideBarr width={width} />
        <main className="main mt-10">
          <div className="bw-full flex-col items-center justify-center  h-70 presentation-photo">
            <div className="flex items-center justify-around w-full  ">
              <div className="w-56">
                <div className="contenu">
                   <h2 className="m-1 font-bold">{singalProduct.title ? singalProduct.title : product[0].title}</h2>
                   <p>{singalProduct.description ? singalProduct.description: product[0].description}</p>
                </div>
              <Link to={`/singlproduct/${singalProduct.id}`}>
                <div className="w-30 bg-[#123] flex items-center justify-center p-1 rounded-xl ">
       <button className="text-white text-[12px]"> Produit Details <ArrowForwardIcon/> </button>
                </div>
                </Link>
              </div>
              <img src={srcPrincipal ? srcPrincipal :product[0].thumbnail} className="bg-cover " />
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
    </div>
  );
}
export default Home;
