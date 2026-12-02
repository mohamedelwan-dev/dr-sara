import{r as i}from"./index-uu30R9h2.js";class s extends Error{constructor(){super("admin-required"),this.name="AdminGuardError"}}async function n(){const{data:r,error:a}=await i().rpc("is_admin");if(a)throw a;if(!r)throw new s}export{n as a};
//# sourceMappingURL=adminGuard-DdA6Safg.js.map
