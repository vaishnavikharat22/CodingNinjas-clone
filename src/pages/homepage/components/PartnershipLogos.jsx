import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PartnershipLogos = () => {
  const [activeCategory, setActiveCategory] = useState('hiring');

  const categories = [
  { id: 'hiring', name: 'Hiring Partners', icon: 'Briefcase' },
  { id: 'technology', name: 'Technology Partners', icon: 'Cpu' },
  { id: 'education', name: 'Education Partners', icon: 'GraduationCap' }];


  const partnerData = {
    hiring: [
    {
      id: 1,
      name: "Google",
      logo: "https://images.unsplash.com/photo-1662947190722-5d272f82a526",
      logoAlt: "Google company logo with colorful letters on white background",
      hiredCount: 234,
      description: "Leading technology company"
    },
    {
      id: 2,
      name: "Microsoft",
      logo: "https://images.unsplash.com/photo-1659889820640-9ea91c7950c3",
      logoAlt: "Microsoft company logo in blue and white corporate colors",
      hiredCount: 189,
      description: "Cloud and productivity solutions"
    },
    {
      id: 3,
      name: "Amazon",
      logo: "https://images.unsplash.com/photo-1704204656144-3dd12c110dd8",
      logoAlt: "Amazon company logo with arrow from A to Z on white background",
      hiredCount: 156,
      description: "E-commerce and cloud computing"
    },
    {
      id: 4,
      name: "Netflix",
      logo: "https://images.unsplash.com/photo-1662338035252-74cdac76bd2a",
      logoAlt: "Netflix company logo in red letters on dark background",
      hiredCount: 98,
      description: "Streaming entertainment service"
    },
    {
      id: 5,
      name: "Meta",
      logo: "https://images.unsplash.com/photo-1644035525244-893298c05355",
      logoAlt: "Meta company logo with infinity symbol in blue gradient",
      hiredCount: 142,
      description: "Social technology company"
    },
    {
      id: 6,
      name: "Apple",
      logo: "https://images.unsplash.com/photo-1734777724067-d13f3ed22e8a",
      logoAlt: "Apple company logo with bitten apple symbol in black",
      hiredCount: 87,
      description: "Consumer electronics and software"
    },
    {
      id: 7,
      name: "Tesla",
      logo: "https://images.unsplash.com/photo-1612810806546-ebbf22b53496",
      logoAlt: "Tesla company logo with stylized T in red on white background",
      hiredCount: 76,
      description: "Electric vehicles and clean energy"
    },
    {
      id: 8,
      name: "Spotify",
      logo: "https://images.unsplash.com/photo-1658489958427-325ded050829",
      logoAlt: "Spotify company logo with green circular waves on black background",
      hiredCount: 65,
      description: "Music streaming platform"
    }],

    technology: [
    {
      id: 9,
      name: "AWS",
      logo: "https://images.unsplash.com/photo-1649734926695-1b1664e98842",
      logoAlt: "Amazon Web Services logo with orange cube and AWS text",
      description: "Cloud computing platform"
    },
    {
      id: 10,
      name: "Docker",
      logo: "https://images.unsplash.com/photo-1650264526473-b4a9f9473664",
      logoAlt: "Docker company logo with blue whale carrying containers",
      description: "Containerization platform"
    },
    {
      id: 11,
      name: "GitHub",
      logo: "https://images.unsplash.com/photo-1654277041218-84424c78f0ae",
      logoAlt: "GitHub logo with black cat mascot and company name",
      description: "Code hosting and collaboration"
    },
    {
      id: 12,
      name: "MongoDB",
      logo: "https://images.unsplash.com/photo-1619525566312-9e5a42c8451f",
      logoAlt: "MongoDB logo with green leaf symbol and company name",
      description: "NoSQL database platform"
    }],

    education: [
    {
      id: 13,
      name: "Stanford University",
      logo: "https://images.unsplash.com/photo-1730612352018-10546c707d72",
      logoAlt: "Stanford University logo with cardinal red tree symbol",
      description: "Leading research university"
    },
    {
      id: 14,
      name: "MIT",
      logo: "https://images.unsplash.com/photo-1571690634739-95a93901fdba",
      logoAlt: "MIT logo with institute name in bold letters",
      description: "Massachusetts Institute of Technology"
    },
    {
      id: 15,
      name: "Harvard",
      logo: "https://images.unsplash.com/photo-1690114365878-8105f7e799cf",
      logoAlt: "Harvard University shield logo with crimson and white colors",
      description: "Ivy League university"
    },
    {
      id: 16,
      name: "UC Berkeley",
      logo: "https://images.unsplash.com/photo-1581808958893-50617fd5ad84",
      logoAlt: "UC Berkeley logo with California golden bear mascot",
      description: "University of California, Berkeley"
    }]

  };

  const currentPartners = partnerData?.[activeCategory] || [];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-amber/10 text-brand-amber px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Award" size={16} />
            <span>Trusted by Industry Leaders</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Our{' '}
            <span className="text-transparent bg-gradient-to-r from-brand-amber to-brand-cyan bg-clip-text">
              Global Partners
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We've partnered with 180+ top companies and universities worldwide to provide 
            our students with the best learning opportunities and career paths.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories?.map((category) =>
          <button
            key={category?.id}
            onClick={() => setActiveCategory(category?.id)}
            className={`
                flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover-lift
                ${activeCategory === category?.id ?
            'bg-primary text-primary-foreground shadow-lg' :
            'bg-card text-muted-foreground hover:text-foreground hover:bg-muted border border-border'}
              `
            }>

              <Icon name={category?.icon} size={18} />
              <span>{category?.name}</span>
            </button>
          )}
        </div>

        {/* Partner Logos Grid */}
        <div className="max-w-6xl mx-auto">
          {activeCategory === 'hiring' ?
          <>
              {/* Hiring Partners with Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                {currentPartners?.map((partner) =>
              <div
                key={partner?.id}
                className="bg-card rounded-xl p-6 border border-border hover-lift holographic-card group">

                    <div className="text-center space-y-4">
                      <div className="h-16 flex items-center justify-center">
                        <Image
                      src={partner?.logo}
                      alt={partner?.logoAlt}
                      className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />

                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-1">{partner?.name}</h3>
                        <p className="text-xs text-muted-foreground mb-3">
                          {partner?.description}
                        </p>
                        <div className="bg-success/10 text-success px-3 py-1 rounded-full text-sm font-semibold">
                          {partner?.hiredCount} hired
                        </div>
                      </div>
                    </div>
                  </div>
              )}
              </div>

              {/* Hiring Stats */}
              <div className="bg-gradient-to-r from-success/10 to-brand-cyan/10 rounded-2xl p-8 border border-success/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-success mb-2">1,247</div>
                    <div className="text-sm text-muted-foreground">Students Hired This Year</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-brand-cyan mb-2">$95K</div>
                    <div className="text-sm text-muted-foreground">Average Starting Salary</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-brand-magenta mb-2">94%</div>
                    <div className="text-sm text-muted-foreground">Job Placement Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-brand-amber mb-2">180+</div>
                    <div className="text-sm text-muted-foreground">Hiring Partners</div>
                  </div>
                </div>
              </div>
            </> : (

          /* Technology & Education Partners */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {currentPartners?.map((partner) =>
            <div
              key={partner?.id}
              className="bg-card rounded-xl p-6 border border-border hover-lift group">

                  <div className="text-center space-y-4">
                    <div className="h-16 flex items-center justify-center">
                      <Image
                    src={partner?.logo}
                    alt={partner?.logoAlt}
                    className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300" />

                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{partner?.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {partner?.description}
                      </p>
                    </div>
                  </div>
                </div>
            )}
            </div>)
          }
        </div>

        {/* Partnership Benefits */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-brand-cyan/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Briefcase" size={24} className="text-brand-cyan" />
            </div>
            <h3 className="text-lg font-bold">Direct Job Placement</h3>
            <p className="text-sm text-muted-foreground">
              Get direct access to job opportunities at our partner companies with fast-track interviews.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-brand-magenta/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Users" size={24} className="text-brand-magenta" />
            </div>
            <h3 className="text-lg font-bold">Industry Mentorship</h3>
            <p className="text-sm text-muted-foreground">
              Learn from engineers and leaders currently working at top tech companies.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-brand-amber/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="Award" size={24} className="text-brand-amber" />
            </div>
            <h3 className="text-lg font-bold">Industry Recognition</h3>
            <p className="text-sm text-muted-foreground">
              Earn certificates and credentials recognized by leading companies worldwide.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-brand-dark to-brand-charcoal rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Join Our Success Network?
            </h3>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Start your journey today and get access to exclusive job opportunities 
              at our partner companies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-brand-amber hover:bg-brand-amber/90 text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover-lift">
                Start Free Trial
              </button>
              <button className="border border-white/20 hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                View All Partners
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default PartnershipLogos;