import React, {Component} from 'react';
import Global from "../../Global";
import axios from "axios";
import {Navigate} from "react-router-dom";

class Create extends Component {

    state = {
        status:false
    }
    url =Global.apiCoches

    cajaId =React.createRef();
    cajaMarca =React.createRef();
    cajaModelo =React.createRef();
    cajaConductor =React.createRef();
    cajaImagen =React.createRef();

    createCoche=(event)=>{
        event.preventDefault()

        let request="api/Coches/InsertCoche"


        let coche={
            idCoche:parseInt(this.cajaId.current.value),
            marca:this.cajaMarca.current.value,
            modelo:this.cajaModelo.current.value,
            conductor:this.cajaConductor.current.value,
            imagen:this.cajaImagen.current.value,
        }

        axios.post(this.url+request,coche).then(response=>{

            console.log(response.data)

            this.setState(
                {status:true
                })
        })
    }

    render() {
        return (
            <div>
                {
                    this.state.status === true &&
                    <Navigate to="/"/>
                }
                <h1 className="text-primary">Create Coche</h1>

                <form className="" >
                    <label htmlFor="">Id:</label>
                    <input type="number" ref={this.cajaId}/><br/>

                    <label htmlFor="">Marca</label>
                    <input type="text" ref={this.cajaMarca}/><br/>

                    <label htmlFor="">Modelo:</label>
                    <input type="text" ref={this.cajaModelo}/><br/>

                    <label htmlFor="">Conductor</label>
                    <input type="text" ref={this.cajaConductor}/><br/>

                    <label htmlFor="">Imagen</label>
                    <input type="text" defaultValue="" ref={this.cajaImagen}/><br/>

                    <button onClick={this.createCoche}>Crear Coche</button>
                </form>
            </div>
        );
    }
}

export default Create;