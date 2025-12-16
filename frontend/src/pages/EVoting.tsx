import { useState } from "react";
import { Card, CardContent } from "../components/ui/Card"
import { Button } from "../components/ui/Button";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EVotingPage() {
  const [selected, setSelected] = useState<string | null>("A");
const navigate = useNavigate()
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-orange-200 via-yellow-100 to-blue-200 p-6">
      <div className="w-full max-w-5xl rounded-3xl bg-white/70 backdrop-blur shadow-xl p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">📄 Blockchain e-voting</h1>
          <Bell className="w-5 h-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Voter Verification */}
          <Card className="rounded-2xl">
            <CardContent className="p-6 text-center space-y-4">
              <div className="text-5xl">🧑‍💻</div>
              <p className="font-medium">Voter Verification</p>
              <p className="text-green-600">Biometric ID Verified</p>
            </CardContent>
          </Card>

          {/* Ballot Selection */}
          <Card className="rounded-2xl md:col-span-1">
            <CardContent className="p-6 space-y-4">
              <h2 className="font-semibold">Ballot Selection</h2>
              {["A", "B", "C"].map((c) => (
                <div
                  key={c}
                  className={`p-3 border rounded-xl cursor-pointer flex items-center gap-3 ${
                    selected === c ? "border-green-500 bg-green-50" : ""
                  }`}
                  onClick={() => setSelected(c)}
                >
                  <div className="w-10 h-10 rounded-full bg-gray-200" />
                  <div>
                    <p className="font-medium">Candidate {c}</p>
                    <p className="text-xs text-gray-500">Candidate description</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Vote Summary */}
          <Card className="rounded-2xl">
            <CardContent className="p-6 space-y-4">
              <h2 className="font-semibold">Vote Summary</h2>
              <div className="bg-blue-50 rounded-xl p-3 text-sm">
                Selected:<br />
                Candidate {selected}
              </div>
              <Button onClick={()=>{navigate("/vote_confirmed",{state:selected})}} className="w-full">Confirm & Encrypt Vote 🔒</Button>
              <p className="text-xs text-gray-500">Transaction hash: 0x92a…4c1d</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
