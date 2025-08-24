
module 0xc028820164e4e74e4573ee0854599acbba5aba6662c167072b026bc78c0259b2::safelaunch {
    use std::signer;
    use std::string::String;
    
    struct Project has key {
        name: String,
        creator: address,
        contract_address: address
    }
    
    public entry fun register_project(
        creator: &signer,
        name: String,
        contract_address: address
    ) {
        let creator_addr = signer::address_of(creator);
        
        move_to(creator, Project {
            name,
            creator: creator_addr,
            contract_address
        });
    }
    
    public fun project_exists(contract_address: address): bool {
        exists<Project>(contract_address)
    }
    
    public fun get_name(contract_address: address): String acquires Project {
        borrow_global<Project>(contract_address).name
    }
    
    public fun get_creator(contract_address: address): address acquires Project {
        borrow_global<Project>(contract_address).creator
    }
}