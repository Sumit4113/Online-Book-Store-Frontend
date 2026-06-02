import React, { useEffect, useState } from "react";
import "../style/PrimiumSubs.css";
import api from "../auth/Api";
import { useNavigate } from "react-router-dom";



export default function PrimiumSubs (){


    return (
        <section>
            	<header class="premium-header">
		<h1>Unlock the Power of Reading</h1>
		<p>
			Upgrade to <strong>Premium</strong> and enjoy exclusive benefits!
		</p>
	</header>

	<main class="premium-container">
		<section class="premium-benefits">
			<img src="/903819.png" alt="Premium Benefits"
				class="premium-image" />
			<div class="premium-content">
				<h2>Why Go Premium?</h2>
				<ul>
					<li>📚 Unlimited access to all books</li>
					<li>🌟 Exclusive book collections</li>
					<li>📥 Download contacts and bookmarks</li>
					<li>📈 Priority support and no ads</li>
				</ul>
			</div>
		</section>

		<section class="premium-subscribe">
			<h2>Subscription Plan</h2>
			<div class="price-box">
				<h3>Premium Membership</h3>
				<p class="price">₹199 / month</p>
				<p>Enjoy unlimited features and elevate your reading experience.</p>
				<a href="/premium/subscribe" class="btn-subscribe">Subscribe Now</a>
			</div>
		</section>

		<section class="premium-faq">
			<h2>Frequently Asked Questions</h2>
			<div class="faq-box">
				<p>
					<strong>How can I pay?</strong><br />You can use UPI, credit/debit
					card, or net banking.
				</p>
				<p>
					<strong>Can I cancel anytime?</strong><br />Yes, subscriptions can
					be canceled from your dashboard.
				</p>
				<p>
					<strong>Will I lose data if I cancel?</strong><br />No, your data
					will be safe and accessible after rejoining.
				</p>
			</div>
		</section>
	</main>

    </section>

    )

}