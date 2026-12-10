import { useScrollReveal } from '../Hooks/useScrollReveal';
import './HowItWorks.css';
import step1 from '../../../assets/howItWork1.png';
import step3 from '../../../assets/howItWork_step3.png';

const PYTHON_CODE_SNIPPET = `# Count from 0 to 4
for number in range(5):
    print(number)`;

function HowItWorks() {
    const [headerRef, headerVisible] = useScrollReveal();
    const [step1Ref, step1Visible] = useScrollReveal();
    const [step2Ref, step2Visible] = useScrollReveal();
    const [step3Ref, step3Visible] = useScrollReveal();

    return (
        <section className="how-it-works" id="how-it-works">
            <div className="container">
                <div
                    ref={headerRef}
                    className={`section-header reveal ${headerVisible ? 'active' : ''}`}
                >
                    <span className="section-tag">How it works?</span>
                    <h2>From First Block to Real Code in Three Steps</h2>
                </div>

                <div className="steps">
                    {/* Step 1 */}
                    <div
                        ref={step1Ref}
                        className={`step-item reveal ${step1Visible ? 'active' : ''}`}
                    >
                        <div className="step-text reveal-item">
                            <span className="step__number">1</span>
                            <div className="step__content">
                                <h3>Build with Blocks</h3>
                                <p>
                                    Start with visual programming using drag-and-drop blocks and understand
                                    coding logic in a fun, simple way.
                                </p>
                            </div>
                        </div>
                        <div
                            className="image reveal-item"
                            style={{ transitionDelay: '150ms' }}
                        >
                            <img src={step1} alt="Build with Blocks 3D illustration" />
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div
                        ref={step2Ref}
                        className={`step-item step2 reveal ${step2Visible ? 'active' : ''}`}
                    >
                        <div
                            className="step-text reveal-item"
                            style={{ transitionDelay: '150ms' }}
                        >
                            <span className="step__number">2</span>
                            <div className="step__content">
                                <h3>Start Coding</h3>
                                <p>
                                    Turn your ideas into real code, learn programming languages
                                    and create your first projects.
                                </p>
                            </div>
                        </div>

                        <div className="image code reveal-item">
                            <div className="header">
                                <div className="colors">
                                    <span style={{ backgroundColor: '#ff5f56' }}></span>
                                    <span style={{ backgroundColor: '#ffbd2e' }}></span>
                                    <span style={{ backgroundColor: '#27c93f' }}></span>
                                </div>
                                <span className="title">Practice_01_loops.py</span>
                            </div>

                            <div className="code__body">
                                <div className="code__snippet">
                                    <pre>
                                        <code>{PYTHON_CODE_SNIPPET}</code>
                                    </pre>
                                </div>

                                <div className="code__hint">
                                    <h5 className="text-yellow">
                                        <i className="fa-solid fa-lightbulb"></i> Rafiq Says:
                                    </h5>
                                    <p>
                                        Don't copy and paste! Put your <code>print()</code> line inside a
                                        <span className="text-yellow"><strong> for </strong></span>
                                        loop and tell Python how many times to repeat it.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div
                        ref={step3Ref}
                        className={`step-item reveal ${step3Visible ? 'active' : ''}`}
                    >
                        <div className="step-text reveal-item">
                            <span className="step__number">3</span>
                            <div className="step__content">
                                <h3>Level Up</h3>
                                <p>
                                    Complete challenges, earn XP, unlock badges, and collect certificates
                                    as you grow your skills.
                                </p>
                            </div>
                        </div>
                        <div
                            className="image reveal-item"
                            style={{ transitionDelay: '150ms' }}
                        >
                            <img src={step3} alt="Level Up achievements illustration" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;