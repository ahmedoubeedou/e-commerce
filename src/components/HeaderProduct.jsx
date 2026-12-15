import {
  Badge,
  IconButton,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
export default function HeaderProduct({nomber_Cart}){
    return (
         <header className="flex items-center justify-between border-b border-gray-200 py-4">
          <span className="text-lg font-extrabold tracking-tight">Boutique Dummy</span>
          <IconButton aria-label="Panier">
            <Badge badgeContent={nomber_Cart} color="secondary" showZero>
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </header>
    )
}