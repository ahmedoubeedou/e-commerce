import axios from "axios";
const pathUrl = "https://dummyjson.com"; 
export async function getAllProduct()
{
let response = await axios.get(`${pathUrl}/products`);
return response.data.products;
}
export async function login(user)
{
    let response = await axios.post(`${pathUrl}/auth/login`,
        { "email": user.email,
        "password":user.password
         })
    return response.data;
}
export async function getUserInformation(token)
{
    let response = await axios.get(`${pathUrl}/auth/profile`,{ headers: {
        'Authorization': `Bearer ${token}`
      }});
    return response.data;
}
export async function getSinglProduct(id) {
    let response = await axios.get(`${pathUrl}/products/${id}`)
    return response.data;
}