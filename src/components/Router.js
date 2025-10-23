import React, {Component} from 'react';
import {BrowserRouter, Route, Routes, useParams} from "react-router-dom";
import App from "../App";
import MenuRutas from "./menurutas/MenuRutas";
import Coches from "./coches/Coches";
import Create from "./create/Create";
import Update from "./update/Update";
import Details from "./details/Details";

class Router extends Component {
    render() {

        function UpdateElement(){
            let{idcoche}=useParams()

            return<Update idcoche={idcoche}/>
        }

        function DetailsElement(){
            let{idcoche}=useParams()

            return<Details idcoche={idcoche}/>
        }
        return (

            <BrowserRouter>
                <MenuRutas/>
                <Routes>
                    <Route path="/" element={<Coches/>}></Route>
                    <Route path="/create" element={<Create/>}></Route>
                    <Route path="/update/:idcoche" element={<UpdateElement/>}></Route>
                    <Route path="/details/:idcoche" element={<DetailsElement/>}></Route>
                </Routes>
            </BrowserRouter>
        );
    }
}

export default Router;