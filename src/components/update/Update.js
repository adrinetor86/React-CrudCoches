import React, {Component} from 'react';
import Global from "../../Global";
import axios from "axios";
import {Navigate} from "react-router-dom";

class Update extends Component {

    url= Global.apiCoches
    state={
        coche:null,
        status:false
    }

    cajaId =React.createRef();
    cajaMarca =React.createRef();
    cajaModelo =React.createRef();
    cajaConductor =React.createRef();
    cajaImagen =React.createRef();



    updateCoche=(event)=>{
        event.preventDefault();
        let request ="api/Coches/UpdateCoche"


        let coche={
            idCoche:parseInt(this.cajaId.current.value),
            marca:this.cajaMarca.current.value,
            modelo:this.cajaModelo.current.value,
            conductor:this.cajaConductor.current.value,
            imagen:this.cajaImagen.current.value,
        }

        axios.put(this.url+request,coche).then(response => {
            console.log("Modificado")

            this.setState({
                status:true
            })
        })


    }


    mostrarCoche=()=>{

        let request="api/Coches/FindCoche/"+this.props.idcoche

        axios.get(this.url+request).then((response)=>{

            console.log(response.data)

            this.setState({
                coche:response.data
            })
        })
    }

    componentDidMount(){
        this.mostrarCoche()
    }
    render() {
        return (
            <div>
                <h1>Update Coche</h1>
                {
                    this.state.status === true &&
                    <Navigate to="/"/>
                }
                {
                    this.state.coche &&
                <form>
                    <label htmlFor="">Id:</label>
                    <input value={this.props.idcoche} ref={this.cajaId}/><br/>

                    <label htmlFor="">Marca</label>
                    <input type="text" defaultValue={this.state.coche.marca} ref={this.cajaMarca}/><br/>

                    <label htmlFor="">Modelo:</label>
                    <input type="text" defaultValue={this.state.coche.modelo} ref={this.cajaModelo}/><br/>

                    <label htmlFor="">Conductor</label>
                    <input type="text" defaultValue={this.state.coche.conductor} ref={this.cajaConductor}/><br/>

                    <label htmlFor="">Imagen</label>
                    <input type="text" defaultValue={this.state.coche.imagen} ref={this.cajaImagen}/><br/>

                    <button onClick={this.updateCoche}>Update Coche</button>
                </form>
                }
            </div>
        );
    }
}

export default Update;