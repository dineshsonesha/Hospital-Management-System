import React from 'react';
import './App.css';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';

import NavbarComponent from './Navbar/NavbarComponent';
import LandingPage from './Routes/LandingPage';
import ListPatientComponent from './Routes/PatientComponents/ListPatientComponent';
import ViewPatientComponent from './Routes/PatientComponents/ViewPatientComponent';
import AddPatientComponent from './Routes/PatientComponents/AddPatientComponent';
import EditPatientComponent from './Routes/PatientComponents/EditPatientComponent';
import ViewProblemComponent from './Routes/PatientComponents/ProblemComponent/ViewProblemComponent';
import ProblemFormComponent from './Routes/PatientComponents/ProblemComponent/ProblemFormComponent';
import ReceipeFormComponent from './Routes/PatientComponents/ReceipeComponent/ReceipeFormComponent';
import IndexPage2 from './Routes/IndexPage2';
import NotFoundComponent from './NotFound/NotFoundComponent';

function App() {
  return (
    <Router>
      <div className="App">
        <NavbarComponent />

        <div className="container mt-3">
          <Switch>
            {/* Public Route */}
            <Route exact path="/" component={LandingPage} />

            {/* Protected Routes */}
            <SignedIn>
              <Route path="/patients" component={ListPatientComponent} />
              <Route path="/view-patient/:patientid" component={ViewPatientComponent} />
              <Route path="/add-patient" component={AddPatientComponent} />
              <Route path="/edit-patient" component={EditPatientComponent} />
              <Route path="/add-problem" component={ProblemFormComponent} />
              <Route path="/problem/:problemid" component={ViewProblemComponent} />
              <Route path="/receipe-form" component={ReceipeFormComponent} />
              <Route path="/de" component={IndexPage2} />
            </SignedIn>

            {/* Redirect to Clerk Sign In if not signed in */}
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>

            {/* 404 Not Found */}
            <Route path="*" component={NotFoundComponent} />
          </Switch>
        </div>
      </div>
    </Router>
  );
}

export default App;
