import{r as i}from"./index-CExD48WB.js";class s extends Error{constructor(){super("admin-required"),this.name="AdminGuardError"}}async function n(){const{data:r,error:a}=await i().rpc("is_admin");if(a)throw a;if(!r)throw new s}export{n as a};
//# sourceMappingURL=adminGuard-BVkdQDyT.js.map
