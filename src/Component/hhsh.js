import React from 'react';
import bg1 from '../img/projects/img1.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRobot, faComments, faGraduationCap, faMicrophoneAlt } from '@fortawesome/free-solid-svg-icons';

const States = () => {
  return (
    <div>
      <div className="section-full bg-white overlay-black-dark bg-img-fix dlab-stats parallax dlab-stats-3"
        style={{ backgroundImage: `url(${bg1})` }}
      >
        <div className='container'>
          <div className='row p-t30'>
            <div className='col-lg-3 col-md-6 col-sm-6'>
              <div className='stats text-black slide-in-left' style={{ textAlign: 'center' }}>

              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row p-t30">
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="stats text-black slide-in-left" style={{ textAlign: 'center' }}>
                <FontAwesomeIcon icon={faRobot} size="2x" style={{ color: '#ffa96a' }} /> <br></br>
                <span>COURSES</span>
                <div className="counter font-26 font-weight-800 m-b5" style={{ color: '#ffa96a' }}>100</div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="stats text-black slide-in-left" style={{ textAlign: 'center' }}>
                <FontAwesomeIcon icon={faComments} size="2x" style={{ color: '#ffa96a' }} /><br></br>
                <span>TECHNO TALKS</span>
                <div className="counter font-26 font-weight-800 m-b5" style={{ color: '#ffa96a' }}>12</div>
                <div className='col-lg-3'>
                  <FontAwesomeIcon icon={faComments} size='2x' style={{ color: '#000' }}><span>
                    TECNO TALKS</span></FontAwesomeIcon>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="stats text-black slide-in-left" style={{ textAlign: 'center' }}>
                <FontAwesomeIcon icon={faGraduationCap} size="2x" style={{ color: '#ffa96a' }} /><br></br>
                <span>PLACEMENTS</span>
                <div className="counter font-26 font-weight-800 m-b5" style={{ color: '#ffa96a' }}>100</div>
                <div className='Col-lg-3 col-md-4'>
                  <div className='counter col-md-3 cols-sm-6'>
                    <FontAwesomeIcon icon={faComments} size='2x' style={{ color: '#ffff' }}>
                      <div className='col-md-4'>

                        <p>
                          <div className='row'>
                            <div className='col-md-4'>
                              <div className='counter col-md-3 cols-sm-6'>
                                <FontAwesomeIcon icon={faComments} size='2x' style={{ color: '#000' }}>

                                  <div className='col-md-4'>
                                    <FontAwesomeIcon icon={faComments} size='1x' style={{ color: '#000' }}></FontAwesomeIcon>
                                  </div>
                                </FontAwesomeIcon>
                              </div>
                              <div className='col-md-4'>
                                <FontAwesomeIcon icon={faComments} size='3x' style={{ color: '#000' }}>
                                  <p className='col-lg-6'> Formated </p>
                                </FontAwesomeIcon>
                              </div>
                              <div className='col-lg-6'>

                              </div>
                            </div>
                            <div className='col-md-4'>

                            </div>
                            <div className='col-md-4'>

                            </div>
                          </div>
                        </p>
                      </div>
                    </FontAwesomeIcon>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6">
              <div className="stats text-black slide-in-left" style={{ textAlign: 'center' }}>
                <FontAwesomeIcon icon={faMicrophoneAlt} size="2x" style={{ color: '#ffa96a' }} /><br></br>
                <span>Branches</span>
                <div className="counter font-26 font-weight-800 m-b5" style={{ color: '#ffa96a' }}>50</div>
              </div>
            </div>
            <div className="FlutterTabs col-lg-3">
              <div className='ReactJs col-lg-3'>
                <h1>Hello Programming data not founded</h1>
              </div>
            </div>
            <div >
              <h2>Making Programming Procedures Not Communites Make the formated </h2>
              <h3>Group Data Not Founded</h3>
            </div>
            <div>
              <p></p>
            </div >
            <div className="counter font-26 font-wight-800 m-b5">
              <p>Paralle</p>
            </div>
            <div>
              <div className='FlutterTabs col-lg-3'>

              </div>
              <div className='stats-data-compoenent col-md-4'>

              </div>
              <div className='row'>
                <div className='col-md-4'>

                </div>
                <div className='col-md-4'>

                </div>
                <div className='col-md-4'>

                </div>
                <div className='col-lg-6'>

                </div>
                <div className='col'>

                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default hhsh;