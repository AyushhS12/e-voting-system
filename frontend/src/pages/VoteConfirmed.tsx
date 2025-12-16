import { CheckCircle } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";

export function VoteConfirmed() {
    const location = useLocation()
    const naviagte = useNavigate()
    useEffect(()=>{
        if(!location.state){
            toast.error("An error Occurred",{
                autoClose:1500
            });
            naviagte("/")
        }
    },[location.state,naviagte])
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-orange-200 via-yellow-100 to-blue-200 p-6">
      <div className="w-full max-w-3xl rounded-3xl bg-white/70 backdrop-blur shadow-xl p-10 text-center space-y-6">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
        <h2 className="text-2xl font-semibold">Vote Confirmed</h2>
        <p className="text-gray-600">Your vote has been securely recorded on the blockchain.</p>
        <Card className="rounded-2xl">
          <CardContent className="p-6 text-left space-y-2">
            <p>Transaction Hash: <b>0x92a…4c1d</b></p>
            <p>Block Number: <b>12345678</b></p>
          </CardContent>
        </Card>
        <Button>Download Receipt</Button>
      </div>
    </div>
  );
}
