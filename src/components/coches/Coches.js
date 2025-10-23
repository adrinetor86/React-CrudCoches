import React, {Component} from 'react';
import Global from '../../Global';
import axios from 'axios';
import {NavLink} from "react-router-dom";

class Coches extends Component {


    state={
    coches:null
    }

    url=Global.apiCoches

    getCoches=()=>{

        let request= "api/Coches"

        axios.get(this.url+request).then((response)=>{
            console.log(response.data)

            this.setState({
                coches:response.data
            })
        })
    }
    borrarCoche=(id)=>{
        let request= "/api/Coches/DeleteCoche/"+id

        axios.delete(this.url+request).then((response)=>{
            console.log("Borrado")
            this.getCoches();
        })
    }
    componentDidMount() {
        this.getCoches();
    }

    render() {
        return (
            <div>
                <h1>COCHES</h1>
                {
                    this.state.coches &&

                    <table className="table table-striped">
                        <thead>
                        <tr>
                            <th>Id</th>
                            <th>Marca</th>
                            <th>Modelo</th>
                            <th>Conductor</th>
                            <th>Imagen</th>
                            <th></th>
                            <th></th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                            {
                              this.state.coches.map((coche,index)=>{
                                  return (<tr key={index}>

                                      <td>{coche.idCoche}</td>
                                      <td>{coche.marca}</td>
                                      <td>{coche.modelo}</td>
                                      <td>{coche.conductor}</td>
                                      <td><img style={{width:"50px",height:"50px"}} src={coche.imagen} alt="a"/></td>
                                      <td>
                                          <button>

                                          <NavLink to={"/update/"+coche.idCoche}>Update</NavLink>
                                          </button>
                                      </td>
                                      <td>
                                          <button>
                                          <NavLink to={"/details/"+coche.idCoche}>Detalles</NavLink>
                                          </button>
                                      </td>
                                      <td>
                                          <button onClick={()=>{this.borrarCoche(coche.idCoche)}}>
                                              Delete
                                          </button>
                                      </td>
                                  </tr>)
                              })
                            }

                        </tbody>
                    </table>
                }

            </div>
        );
    }
}

export default Coches;