import React, {Component} from 'react';
import Global from "../../Global";
import axios from "axios";

class Details extends Component {

    url= Global.apiCoches

    state={
        coche:null
    }

    cargarCoche=()=>{

        let request="api/Coches/FindCoche/"+this.props.idcoche

        axios.get(this.url+request).then((response)=>{

            console.log(response.data)

            this.setState({
                coche:response.data
            })
        })
    }

    componentDidMount() {
        this.cargarCoche();
    }

    render() {
        return (
            <div>
                <h1>Detalles</h1>

                {
                    this.state.coche &&

                    <dl>
                        <li>{this.state.coche.idCoche}</li>
                        <li>{this.state.coche.marca}</li>
                        <li>{this.state.coche.modelo}</li>
                        <li>{this.state.coche.conductor}</li>
                        <li>{this.state.coche.imagen}</li>
                    </dl>
                }
            </div>
        );
    }
}

export default Details;