import { createBrowserRouter } from "react-router";
import mainLayout from "../Layouts/mainLayout";
import home from "../pages/home";
import Login from "../pages/Authentication/Login";
import Register from "../pages/Authentication/Register";
import PetListing from "../pages/PetListing";
import PetDetails from "../pages/PetDetails";
import DonationCampaigns from "../pages/DonationCampaigns";
import AddDonationCampaign from "../pages/AddDonationCampaign";
import DonationDetails from "../pages/DonationDetails";

// Dashboard pages
import DashboardLayout from "../layouts/DashboardLayout";  // <- add this import
import AddPetForm from "../pages/dashboard/AddPetForm";
import UpdatePetForm from "../pages/dashboard/UpdatePetForm";
import MyPets from "../pages/dashboard/MyPets";
import CreateDonationCampaign from "../pages/dashboard/CreateDonationCampaign";
import MyDonations from "../pages/dashboard/MyDonations";
import AdoptionRequests from "../pages/dashboard/AdoptionRequests";
import UsersList from "../pages/dashboard/UsersList";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: mainLayout,
    children: [
      { index: true, Component: home },
      { path: "pets", Component: PetListing },
      { path: "pets/:id", Component: PetDetails },

      { path: "auth/login", Component: Login },
      { path: "auth/register", Component: Register },

      { path: "donations", Component: DonationCampaigns },
      { path: "donations/:id", Component: DonationDetails },

      { path: "dashboard/add-campaign", Component: AddDonationCampaign }, // If this is outside new dashboard layout, keep here or move below

      // Dashboard routes wrapped in DashboardLayout
      {
        path: "dashboard",
        Component: DashboardLayout,
        children: [
          { index: true, Component: AddPetForm }, // default dashboard page
          { path: "add-pet", Component: AddPetForm },
          { path: "update-pet/:id", Component: UpdatePetForm },
          { path: "my-pets", Component: MyPets },
          { path: "create-donation", Component: CreateDonationCampaign },
          { path: "my-donations", Component: MyDonations },
          { path: "adoption-requests", Component: AdoptionRequests },
          { path: "users", Component: UsersList },
        ],
      },
    ],
  },
]);
