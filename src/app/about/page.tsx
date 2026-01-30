export default function About() {
    return (
        <div className="container mx-auto px-4 py-16 space-y-16">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 w-full max-w-md aspect-square bg-slate-200 rounded-full mx-auto relative overflow-hidden shadow-2xl border-4 border-white">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                        [Profile Picture]
                    </div>
                </div>
                <div className="flex-1 space-y-6">
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-brand">
                        About Suher Mo
                    </h1>
                    <h2 className="text-xl font-medium text-slate-700">
                        HR Consultant at Sagenn Language School
                    </h2>
                    <div className="space-y-4 text-slate-600 leading-relaxed">
                        <p>
                            I am a passionate HR professional with over 5 years of hands-on experience in human resources and organizational development. Currently serving as a consultant at Sagenn Language School, I specialize in creating supportive environments where both employees and organizations can thrive.
                        </p>
                        <p>
                            My journey began with a deep curiosity about efficient workplace dynamics. Over the years, I have honed my skills in talent acquisition, employee relations, and strategic planning. I believe that effective HR is not just about policies—it&apos;s about people.
                        </p>
                        <p>
                            As a mentor, I take pride in guiding individuals through their career challenges, helping them refine their professional narratives, and unlocking their true potential. Whether it&apos;s crafting the perfect resume or navigating complex workplace situations, I am here to help.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="p-4 bg-primary-50 rounded-xl border border-primary-100">
                            <h3 className="font-bold text-primary-700">5+ Years</h3>
                            <p className="text-sm text-primary-600">Professional Experience</p>
                        </div>
                        <div className="p-4 bg-secondary-50 rounded-xl border border-secondary-100">
                            <h3 className="font-bold text-secondary-700">Mentorship</h3>
                            <p className="text-sm text-secondary-600">Dedicated Career Guidance</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-slate-50 rounded-3xl p-8 md:p-12 text-center space-y-8">
                <h2 className="text-3xl font-bold text-slate-900">My Core Values</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Empowerment", desc: "Helping you take control of your career path with confidence." },
                        { title: "Integrity", desc: "Building trust through transparent and honest communication." },
                        { title: "Growth", desc: "Continuous learning and development for long-term success." },
                    ].map((val, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{val.title}</h3>
                            <p className="text-slate-600 text-sm">{val.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
