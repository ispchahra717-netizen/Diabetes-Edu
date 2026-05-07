import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FontSizeProvider } from "@/hooks/useFontSize";
import Home from "@/pages/Home";
import Conseils from "@/pages/Conseils";
import Rappels from "@/pages/Rappels";
import Diabete from "@/pages/Diabete";
import Contact from "@/pages/Contact";
import Mesure from "@/pages/Mesure";
import Pied from "@/pages/Pied";
import Regime from "@/pages/Regime";
import Insuline from "@/pages/Insuline";
import Plaies from "@/pages/Plaies";
import Quiz from "@/pages/Quiz";
import Urgence from "@/pages/Urgence";
import Objectifs from "@/pages/Objectifs";
import Probleme from "@/pages/Probleme";
import DossierMedical from "@/pages/DossierMedical";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/conseils" component={Conseils} />
      <Route path="/rappels" component={Rappels} />
      <Route path="/diabete" component={Diabete} />
      <Route path="/contact" component={Contact} />
      <Route path="/mesure" component={Mesure} />
      <Route path="/pied" component={Pied} />
      <Route path="/regime" component={Regime} />
      <Route path="/insuline" component={Insuline} />
      <Route path="/plaies" component={Plaies} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/urgence" component={Urgence} />
      <Route path="/objectifs" component={Objectifs} />
      <Route path="/probleme" component={Probleme} />
      <Route path="/dossier" component={DossierMedical} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <FontSizeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </FontSizeProvider>
  );
}

export default App;
