import React from "react";

const NewCovered = () => {
    return (
        <div
            className="comm-insight"
            style={{
                width: "80%", // Decrease the width to 80% or set a fixed width like '960px'
                maxWidth: "1200px", // Optional: Set a maximum width
                margin: "0 auto", // Center the container
                display: "flex",
                marginTop:'50px'
            }}
          >
            {/* Left Side Content */}
            <div
                className="left-side"
                style={{
                    flex: 1, // Take up remaining space
                    paddingRight: "20px",
                    display: "flex",
                    flexDirection: "column",
                    // justifyContent: "center",
                    alignItems: "flex-start", // Align text to the left
                }}
            >
                <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
                    <span style={{ color: 'rgb(254 153 0)' }}>Discover the Latest</span> News and Insights
                </h1>
                <p style={{ fontSize: "16px", color: "#333", lineHeight: "1.6", textAlign: 'justify' }}>
                    Stay updated with the latest trends, articles, and case studies that
                    are shaping the future of technology and business. Our team brings you
                    the most relevant stories, insights, and thought leadership to help you
                    stay ahead.
                </p>
                <p style={{ fontSize: "16px", color: "#333", lineHeight: "1.6", textAlign: 'justify' }}>
                    Explore our featured blog posts, whitepapers, and news that are
                    revolutionizing industries globally. Learn from experts, explore
                    innovative solutions, and gain valuable knowledge.
                </p>
                <p style={{ fontSize: "16px", color: "#333", lineHeight: "1.6", textAlign: 'justify' }}>
                    Stay updated with the latest trends, articles, and case studies that
                    are shaping the future of technology and business. Our team brings you
                    the most relevant stories, insights, and thought leadership to help you
                    stay ahead.
                </p>
                <p style={{ fontSize: "16px", color: "#333", lineHeight: "1.6", textAlign: 'justify' }}>
                    Explore our featured blog posts, whitepapers, and news that are
                    revolutionizing industries globally. Learn from experts, explore
                    innovative solutions, and gain valuable knowledge.
                </p>
            </div>

            {/* Right Side - Card Grid */}
            <div className="right-side" style={{ flex: 1 }}>
                {/* Card Grid */}
                <div className="container">
                    <div className="row" style={{ marginBottom: "20px" }}>
                        {/* First Card */}
                        <div className="col-12 col-md-6">
                            <div
                                className="card"
                                style={{
                                    width: "100%",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    position: "relative",
                                    // height: "100%",
                                }}
                            >
                                <img
                                    src="#"
                                    alt="Automated Robotic Guidance"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        borderRadius: "10px",
                                    }}
                                />
                                <div
                                    className="card-content"
                                    style={{
                                        padding: "15px",
                                        position: "absolute",
                                        top: "0", // Position content at the top
                                        left: "0",
                                        color: "white",
                                        background: "rgba(0, 0, 0, 0.6)",
                                        borderRadius: "10px",
                                        width: "100%",
                                        height: "100%", // Extend background color to fill the entire card
                                        display: "flex", // Use flexbox for vertical alignment
                                        flexDirection: "column", // Ensure text flows vertically
                                        justifyContent: "flex-end", // Position text at the bottom 
                                        marginTop: '-10px', // 
                                    }}
                                >
                                    <h5 style={{ fontSize: "46px", margin: "0", color: "rgb(254 153 0)" }}>Blog</h5>
                                    <h3 style={{ fontSize: "18px", margin: "5px 0", color: '#fff' }}>
                                        Automated Robotic Guidance for Radial Artery Catheterization
                                    </h3>
                                    <a
                                        href="newsandevents"
                                        style={{
                                            color: "#000",
                                            textDecoration: "none",
                                            backgroundColor: "rgb(254 153 0)", // Button background color
                                            padding: "10px 15px", // Padding around the text
                                            borderRadius: "5px", // Rounded corners for the button
                                            display: "inline-block", // Ensure it behaves like a button
                                            marginTop: "10px", // Space between the text and the button
                                            maxWidth: "170px", // Limit the maximum width of the button
                                            width: "auto", // Allow width to adjust based on content
                                            marginLeft: '40px'
                                        }}
                                    >
                                        Read More →
                                    </a>

                                </div>
                            </div>
                        </div>

                        {/* Second Card */}
                        <div className="col-12 col-md-6">
                            <div
                                className="card"
                                style={{
                                    width: "100%",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    position: "relative",
                                    // height: "100%", 
                                }}
                            >
                                <img
                                    src="#"
                                    alt="Building a Sustainable Future"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        borderRadius: "10px",
                                    }}
                                />
                                <div
                                    className="card-content"
                                    style={{
                                        padding: "15px",
                                        position: "absolute",
                                        top: "0", // Position content at the top
                                        left: "0",
                                        color: "white",
                                        background: "rgba(0, 0, 0, 0.6)",
                                        borderRadius: "10px",
                                        width: "100%",
                                        height: "100%", // Extend background color to fill the entire card
                                        display: "flex", // Use flexbox for vertical alignment
                                        flexDirection: "column", // Ensure text flows vertically
                                        justifyContent: "flex-end", // Position text at the bottom
                                    }}
                                >
                                    <h5 style={{ fontSize: "46px", margin: "0", color: "rgb(254 153 0)" }}>Blog</h5>
                                    <h3 style={{ fontSize: "18px", margin: "5px 0", color: '#fff' }}>
                                        Building a Sustainable Future: Envison & IBM in Energy Utilities
                                    </h3>
                                    <a
                                        href="newsandevents"
                                        style={{
                                            color: "#000",
                                            textDecoration: "none",
                                            backgroundColor: "rgb(254 153 0)", // Button background color
                                            padding: "10px 15px", // Padding around the text
                                            borderRadius: "5px", // Rounded corners for the button
                                            display: "inline-block", // Ensure it behaves like a button
                                            marginTop: "10px", // Space between the text and the button
                                            maxWidth: "170px", // Limit the maximum width of the button
                                            width: "auto", // Allow width to adjust based on content
                                            marginLeft: '40px'
                                        }}
                                    >
                                        Read More →
                                    </a>

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Second Row with 1 Card */}
                    <div className="row">
                        {/* Third Card */}
                        <div className="col-12">
                            <div
                                className="card"
                                style={{
                                    width: "100%",
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    position: "relative",
                                    // height: "100%", 
                                }}
                            >
                                <img
                                    src="#"
                                    alt="Proactive 5G Security"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        borderRadius: "10px",
                                    }}
                                />



                                <div
                                    className="card-content"
                                    style={{
                                        padding: "15px",
                                        position: "absolute",
                                        top: "0", // Position content at the top
                                        left: "0",
                                        color: "white",
                                        background: "rgba(0, 0, 0, 0.6)",
                                        borderRadius: "10px",
                                        width: "100%",
                                        height: "100%", // Extend background color to fill the entire card
                                        display: "flex", // Use flexbox for vertical alignment
                                        flexDirection: "column", // Ensure text flows vertically
                                        justifyContent: "flex-end", // Position text at the bottom
                                    }}
                                >
                                    <h5 style={{ fontSize: "46px", margin: "0", color: "rgb(254 153 0)" }}>Whitepaper</h5>
                                    <h3 style={{ fontSize: "18px", margin: "5px 0", color: '#fff' }}>
                                        Proactive 5G Security: Tackling Risks with Generative AI
                                    </h3>
                                    <a
                                        href="newsandevents"
                                        style={{
                                            color: "#000",
                                            textDecoration: "none",
                                            backgroundColor: "rgb(254 153 0)", // Button background color
                                            padding: "10px 15px", // Padding around the text
                                            borderRadius: "5px", // Rounded corners for the button
                                            display: "inline-block", // Ensure it behaves like a button
                                            marginTop: "10px", // Space between the text and the button
                                            maxWidth: "170px", // Limit the maximum width of the button
                                            width: "auto", // Allow width to adjust based on content
                                            marginLeft: '170px'
                                        }}
                                    >
                                        Read More →
                                    </a>

                                </div>
                            </div>
                        </div>
                    </div>



                </div>
            </div>
        </div>
    );
};

export default NewCovered;
