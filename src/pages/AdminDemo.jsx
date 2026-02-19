import SectionTitle from "../components/SectionTitle";
import { adminStats } from "../data/admin";

const AdminDemo = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">

      <SectionTitle title="Admin Dashboard (Demo)" />

      <div className="grid md:grid-cols-4 gap-6">

        <div className="border border-gold/20 p-6">
          <div className="text-gray-400 text-sm">Total Projects</div>
          <div className="text-3xl text-gold mt-2">
            {adminStats.totalProjects}
          </div>
        </div>

        <div className="border border-gold/20 p-6">
          <div className="text-gray-400 text-sm">Ongoing</div>
          <div className="text-3xl text-gold mt-2">
            {adminStats.ongoing}
          </div>
        </div>

        <div className="border border-gold/20 p-6">
          <div className="text-gray-400 text-sm">Completed</div>
          <div className="text-3xl text-gold mt-2">
            {adminStats.completed}
          </div>
        </div>

        <div className="border border-gold/20 p-6">
          <div className="text-gray-400 text-sm">Leads</div>
          <div className="text-3xl text-gold mt-2">
            {adminStats.leads}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDemo;
