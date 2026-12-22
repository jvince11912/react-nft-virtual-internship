import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles
import './Category.css'

export default function Category() {
    AOS.init();

    return (
        <div className="section category" id="section-category">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                       <div className="text-center"><h2>Browse by category</h2><div className="small-border bg-color-2"></div></div>
                    </div>
                    
                    <div data-aos="zoom-in" style={{"visibility": "visible", "animationDelay": "8.5s"}}
                         className="col-md-2 col-sm-4 col-6 mb-sm-30">
                        <a className="icon-box style-2 rounded" href="/explore">
                            <i className="fa fa-image"></i><span>Art</span>
                        </a>
                    </div>
                    <div data-aos="fade-down" style={{"visibility": "visible", "animationDelay": "6.5s"}}
                         className="col-md-2 col-sm-4 col-6 mb-sm-30 ">
                        <a className="icon-box style-2 rounded" href="/explore"><i className="fa fa-music"></i><span>Music</span></a>
                    </div>
                    <div data-aos="fade-right" style={{"visibility": "visible", "animationDelay": "7.5s"}}
                         className="col-md-2 col-sm-4 col-6 mb-sm-30 ">
                        <a className="icon-box style-2 rounded" href="/explore"><i className="fa fa-search"></i><span>Domain Names</span></a>
                    </div>
                     <div data-aos="fade-left" style={{"visibility": "visible", "animationDelay": "8.5s"}}
                         className="col-md-2 col-sm-4 col-6 mb-sm-30 ">                        
                        <a className="icon-box style-2 rounded" href="/explore"><i className="fa fa-globe"></i><span>Virtual Worlds</span></a>
                    </div>
                    
                   <div data-aos="flip-left" style={{"visibility": "visible", "animationDelay": "20.5s"}}
                         className="col-md-2 col-sm-4 col-6 mb-sm-30 ">                        
                        <a className="icon-box style-2 rounded" href="/explore"><i className="fa fa-address-card"></i><span>Trading Cards</span></a>
                    </div>
                   <div data-aos="flip-right" style={{"visibility": "visible", "animationDelay": "20.5s"}}
                         className="col-md-2 col-sm-4 col-6 mb-sm-30 ">                        
                        <a className="icon-box style-2 rounded" href="/explore"><i className="fa fa-th"></i><span>Collectibles</span></a>
                    </div> 
                  
                </div>
            </div>
        </div>
    )
}