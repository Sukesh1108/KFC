import { Component } from "react";

export default class Footer extends Component{
    render(){
        return <>
        <footer id="footer">
            <img src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill" alt="" id="footerImage"/>
            <div className="footer_items">
                <h2>Legal</h2>
                <span>Terms and Conditions</span>
                <span>Privacy Center</span>
                <span>Disclaimer</span>
                <span>Caution Notice</span>
            </div>
            <div className="footer_items">
                <h2>KFC India</h2>
                <span>About KFC</span>
                <span>KFC Care</span>
                <span>Carrers</span>
                <span>Our Golden Past</span>
                <span>Responsible</span>
                <span>Disclosure</span>
            </div>
            <div className="footer_items">
                <h2>KFC Food</h2>
                <span>Menu</span>
                <span>Order Lookup</span>
                <span>Gift Card</span>
                <span>Nutrition &</span>
                <span>Allergen</span>
            </div>
            <div className="footer_items">
                 <h2>Support</h2>
                <span>Get Help</span>
                <span>Contact Us</span>
                <span>KFC Feedback</span>
                <span>Privacy Center</span>
            </div>
            <div className="footer_items" id="locationfooter">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/6qgKpWUOIsrIiazhk3cdmF/d60b4c20be69bab1f939bf33348b67e9/Find_KFC.svg?h=15&w=11&fm=webp&fit=fill" alt="" />
                <u>Find A KFC</u>
            </div>
            <div className="footer_items">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill" alt="" className="playImage"/>
                <img src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill" alt="" className="playImage"/>
            </div>
        </footer>
        <footer id="footer1">
            <h2 id="footer1h2">Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423</h2>
           <div id="fimages_container">
                <img src="https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="footerImages1"/>
                <img src="https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="footerImages1"/>
                <img src="https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg?h=60&w=60&fm=webp&fit=fill" alt="" className="footerImages1"/>
           </div>
           </footer>
        </>
    }
}