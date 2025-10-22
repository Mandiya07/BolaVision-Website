import React, { Suspense, lazy } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import LoadingSpinner from './components/LoadingSpinner';
import AdminLayout from './components/AdminLayout';
import { useAuth } from './contexts/AuthContext';

const HomePage = lazy(() => import('./pages/HomePage'));
const FixturesPage = lazy(() => import('./pages/FixturesPage'));
const TeamsPage = lazy(() => import('./pages/TeamsPage'));
const TeamProfilePage = lazy(() => import('./pages/TeamProfilePage'));
const StandingsPage = lazy(() => import('./pages/StandingsPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const HighlightsPage = lazy(() => import('./pages/HighlightsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SubmitMatchPage = lazy(() => import('./pages/SubmitMatchPage'));
const AddPlayerPage = lazy(() => import('./pages/AddPlayerPage'));
const PlayerProfilePage = lazy(() => import('./pages/PlayerProfilePage'));
const UploadSchedulePage = lazy(() => import('./pages/UploadSchedulePage'));
const GenerateArticlePage = lazy(() => import('./pages/GenerateArticlePage'));
const RegisterOrgPage = lazy(() => import('./pages/RegisterOrgPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const ManageLeagueResultsPage = lazy(() => import('./pages/ManageLeagueResultsPage'));
const UploadLeagueSchedulePage = lazy(() => import('./pages/UploadLeagueSchedulePage'));
const ManageLeagueStandingsPage = lazy(() => import('./pages/ManageLeagueStandingsPage'));
const ManageLeaguePage = lazy(() => import('./pages/ManageLeaguePage'));
const CreateTeamPage = lazy(() => import('./pages/CreateTeamPage'));
const MatchDetailPage = lazy(() => import('./pages/MatchDetailPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ComparePlayersPage = lazy(() => import('./pages/ComparePlayersPage'));
const PlayerOfTheWeekPage = lazy(() => import('./pages/PlayerOfTheWeekPage'));
const UploadPhotosPage = lazy(() => import('./pages/UploadPhotosPage'));
const SubmitArticlePage = lazy(() => import('./pages/SubmitArticlePage'));
const AIInternationalFixturesPage = lazy(() => import('./pages/AIInternationalFixturesPage'));
const InternationalFixturesPage = lazy(() => import('./pages/InternationalFixturesPage'));
const TournamentsPage = lazy(() => import('./pages/TournamentsPage'));
const TournamentBracketPage = lazy(() => import('./pages/TournamentBracketPage'));
const CreateTournamentPage = lazy(() => import('./pages/CreateTournamentPage'));
const SubscriptionPage = lazy(() => import('./pages/SubscriptionPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const ManageSubscriptionPage = lazy(() => import('./pages/ManageSubscriptionPage'));
const LiveConnectPage = lazy(() => import('./pages/LiveConnectPage'));
const BroadcastPage = lazy(() => import('./pages/BroadcastPage'));
const LivePage = lazy(() => import('./pages/LivePage'));
const ManageCommercePage = lazy(() => import('./pages/ManageCommercePage'));
const OrgSubscriptionPage = lazy(() => import('./pages/OrgSubscriptionPage'));
const WriteForUsPage = lazy(() => import('./pages/WriteForUsPage'));
const AuthorProfilePage = lazy(() => import('./pages/AuthorProfilePage'));
const ArticleAnalyticsPage = lazy(() => import('./pages/ArticleAnalyticsPage'));
const JournalistProPage = lazy(() => import('./pages/JournalistProPage'));


const LeagueAdminRoutes = () => (
  <AdminLayout>
    <Outlet />
  </AdminLayout>
);

const SiteAdminRoutes = () => (
  <AdminLayout>
    <Outlet />
  </AdminLayout>
);

const ClubAdminRoutes = () => (
  // Club admins currently don't have a shared layout, they see the main dashboard.
  // This could be extended in the future if their dashboard grows.
  <Outlet />
);

const PhotoJournoRoutes = () => (
    <Outlet />
);


const App: React.FC = () => {
    const { user } = useAuth();
  return (
    <div className="bg-bolavision-black min-h-screen text-white font-sans">
      <Header />
      <main className="pt-20">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/fixtures" element={<FixturesPage />} />
            <Route path="/international-fixtures" element={<InternationalFixturesPage />} />
            <Route path="/tournaments" element={<TournamentsPage />} />
            <Route path="/tournaments/:tournamentId" element={<TournamentBracketPage />} />
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/teams/:teamId" element={<TeamProfilePage />} />
            <Route path="/matches/:matchId" element={<MatchDetailPage />} />
            <Route path="/players/:playerId" element={<PlayerProfilePage />} />
            <Route path="/compare-players" element={<ComparePlayersPage />} />
            <Route path="/standings" element={<StandingsPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:articleId" element={<ArticleDetailPage />} />
            <Route path="/highlights" element={<HighlightsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterOrgPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/player-of-the-week" element={<PlayerOfTheWeekPage />} />
            <Route path="/subscribe" element={<SubscriptionPage />} />
            <Route path="/broadcast" element={<BroadcastPage />} />
            <Route path="/live" element={<LivePage />} />
            <Route path="/write-for-us" element={<WriteForUsPage />} />
            <Route path="/author/:authorId" element={<AuthorProfilePage />} />
            <Route path="/journalist-pro" element={<JournalistProPage />} />
            

            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/dashboard/subscription" element={<ProtectedRoute><ManageSubscriptionPage /></ProtectedRoute>} />
            <Route path="/live/connect" element={<ProtectedRoute><LiveConnectPage /></ProtectedRoute>} />
            <Route path="/dashboard/upgrade" element={<ProtectedRoute><OrgSubscriptionPage /></ProtectedRoute>} />

            
            {/* Club Admin Routes */}
            <Route element={<ProtectedRoute><ClubAdminRoutes /></ProtectedRoute>}>
                 <Route path="/submit-match" element={<SubmitMatchPage />} />
                <Route path="/dashboard/add-player" element={<AddPlayerPage />} />
                <Route path="/dashboard/upload-schedule" element={<UploadSchedulePage />} />
                <Route path="/dashboard/generate-article" element={<GenerateArticlePage />} />
                <Route path="/dashboard/create-team" element={<CreateTeamPage />} />
                <Route path="/dashboard/create-tournament" element={<CreateTournamentPage />} />
                <Route path="/dashboard/commerce" element={<ManageCommercePage />} />
            </Route>

            {/* League Admin Routes */}
             <Route element={<ProtectedRoute><LeagueAdminRoutes /></ProtectedRoute>}>
                <Route path="/dashboard/manage-results" element={<ManageLeagueResultsPage />} />
                <Route path="/dashboard/upload-league-schedule" element={<UploadLeagueSchedulePage />} />
                <Route path="/dashboard/manage-standings" element={<ManageLeagueStandingsPage />} />
                <Route path="/dashboard/manage-league" element={<ManageLeaguePage />} />
                <Route path="/dashboard/create-tournament" element={<CreateTournamentPage />} />
            </Route>

            {/* Site Admin Routes */}
            <Route element={<ProtectedRoute><SiteAdminRoutes /></ProtectedRoute>}>
              <Route path="/dashboard/ai-importer" element={<AIInternationalFixturesPage />} />
              <Route path="/dashboard/create-league" element={<RegisterOrgPage />} />
            </Route>

            {/* Photojournalist Routes */}
            <Route element={<ProtectedRoute><PhotoJournoRoutes /></ProtectedRoute>}>
              <Route path="/dashboard/upload-photos" element={<UploadPhotosPage />} />
              <Route path="/dashboard/submit-article" element={<SubmitArticlePage />} />
              <Route path="/dashboard/analytics" element={<ArticleAnalyticsPage />} />
            </Route>
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default App;